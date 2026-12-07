/**
 * ============================================================
 *  PONT DE SAUVEGARDE — Application Garderie APEAMR
 * ============================================================
 *  Ce script vit sur les serveurs de Google (rien à installer
 *  sur un ordinateur). Il reçoit les sauvegardes de
 *  l'application et les range dans un Google Sheet :
 *  une ligne = une sauvegarde datée (historique conservé).
 *
 *  Installation : voir PAS_A_PAS_DRIVE.md à la racine du projet.
 * ============================================================
 */

// 🔐 CLÉ SECRÈTE : elle ne vit PAS dans ce code, mais dans le « tiroir » du
// projet : Paramètres du projet ⚙️ → Propriétés du script → propriété nommée CLE.
// Ainsi, même quelqu'un qui lit ce code (partage « lecteur ») ne voit jamais la clé.
// Pour la changer : modifiez la propriété — pas le code. Si la propriété est absente
// ou vide, le script refuse toute demande (sécurité par échec sûr).
const CLE = PropertiesService.getScriptProperties().getProperty('CLE') || '';

const NOM_ONGLET = 'Sauvegardes';
const MAX_LIGNES = 200; // nombre de sauvegardes conservées dans l'historique

// VARIANTE B (script autonome créé depuis script.google.com) :
// collez ici l'ID du Google Sheet (la longue suite de lettres/chiffres
// dans l'URL du Sheet, entre /d/ et /edit). Laissez vide en variante A.
const SPREADSHEET_ID = '';

function getTableur() {
  if (SPREADSHEET_ID) {
    let id = String(SPREADSHEET_ID).trim();
    // Tolère qu'on ait collé l'URL complète du Sheet au lieu de l'ID seul
    if (id.indexOf('/d/') !== -1) {
      const m = id.match(/\/d\/([a-zA-Z0-9_-]+)/);
      if (m) id = m[1];
    } else if (id.indexOf('/') !== -1 || id.indexOf('#') !== -1) {
      // ID collé avec une fin d'URL du type "...Uo/edit?gid=0#gid=0"
      const m = id.match(/^([a-zA-Z0-9_-]+)/);
      if (m) id = m[1];
    }
    return SpreadsheetApp.openById(id);
  }
  return SpreadsheetApp.getActiveSpreadsheet(); // variante A : script lié au Sheet
}

// Test dans le navigateur : ouvrir l'URL .../exec doit répondre OK
function doGet() {
  return repondre({ ok: true, script: 'garderie-apeamr', version: 1 });
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.cle !== CLE) return repondre({ ok: false, erreur: 'Clé invalide' });

    // Évite que deux envois simultanés s'écrasent
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const ss = getTableur();
      let f = ss.getSheetByName(NOM_ONGLET);
      if (!f) f = ss.insertSheet(NOM_ONGLET);
      if (f.getLastRow() === 0) f.appendRow(['Date', 'Nb enfants', 'Sauvegarde (JSON)']);

      if (body.action === 'sauver') {
        f.appendRow([new Date(), body.nbEnfants || 0, body.json || '']);
        const surplus = f.getLastRow() - 1 - MAX_LIGNES;
        if (surplus > 0) f.deleteRows(2, surplus);
        return repondre({ ok: true });
      }

      if (body.action === 'lire') {
        const n = f.getLastRow();
        if (n < 2) return repondre({ ok: true, json: '' }); // aucune sauvegarde encore
        const ligne = f.getRange(n, 1, 1, 3).getValues()[0];
        return repondre({ ok: true, json: String(ligne[2] || ''), date: ligne[0] ? new Date(ligne[0]).toISOString() : '' });
      }

      return repondre({ ok: false, erreur: 'Action inconnue' });
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return repondre({ ok: false, erreur: String(err) });
  }
}

function repondre(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
