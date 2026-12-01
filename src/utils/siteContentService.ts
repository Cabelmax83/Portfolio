import type { User } from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { ADMIN_EMAIL } from '../data/portfolioData';
import { OperationType, db, handleFirestoreError } from '../firebase';
import type { SiteContent } from '../types/portfolio';
import {
  buildSiteGeneralPayload,
  buildSiteProjectsPayload,
  isAuthorizedAdminEmail,
  mergeRemoteSiteContent,
} from './portfolioLogic';

export async function checkUserIsAdmin(user: User | null): Promise<boolean> {
  if (!user) return false;
  if (isAuthorizedAdminEmail(user.email, user.emailVerified, ADMIN_EMAIL)) {
    return true;
  }
  if (!user.emailVerified) return false;
  try {
    const adminSnap = await getDoc(doc(db, 'admins', user.uid));
    return adminSnap.exists();
  } catch {
    return false;
  }
}

export async function fetchPublishedSiteContent(defaults: SiteContent): Promise<SiteContent> {
  let generalData: Record<string, unknown> | null = null;
  let projectsData: Record<string, unknown> | null = null;

  try {
    const generalSnap = await getDoc(doc(db, 'site_content', 'general'));
    if (generalSnap.exists()) {
      generalData = generalSnap.data() as Record<string, unknown>;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'site_content/general');
  }

  try {
    const projectsSnap = await getDoc(doc(db, 'site_content', 'projects'));
    if (projectsSnap.exists()) {
      projectsData = projectsSnap.data() as Record<string, unknown>;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'site_content/projects');
  }

  return mergeRemoteSiteContent(defaults, generalData, projectsData);
}

export async function savePublishedSiteContent(
  content: SiteContent,
  uid: string,
): Promise<void> {
  const generalPayload = buildSiteGeneralPayload(content, uid);
  const projectsPayload = buildSiteProjectsPayload(content, uid);

  try {
    await setDoc(doc(db, 'site_content', 'general'), {
      ...generalPayload,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'site_content/general');
  }

  try {
    await setDoc(doc(db, 'site_content', 'projects'), {
      ...projectsPayload,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'site_content/projects');
  }
}

export async function compressImageToDataUrl(
  file: File,
  maxWidth = 1200,
  maxCharLength = 220000,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Impossible de lire le fichier image.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format d’image non pris en charge.'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / Math.max(1, img.width));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Contexte graphique indisponible.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        let quality = 0.84;
        let dataUrl = canvas.toDataURL('image/webp', quality);
        if (!dataUrl.startsWith('data:image/webp')) {
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }

        while (dataUrl.length > maxCharLength && quality > 0.35) {
          quality -= 0.12;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }

        if (dataUrl.length > 340000) {
          reject(
            new Error(
              'Image trop volumineuse après compression. Utilisez une image plus légère ou une URL https://.',
            ),
          );
          return;
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
