import pages from './pagines.json' with {type:'json'};
import panel from './galetes.html?raw';

export const infoPages = () => pages;
export const consentPanel = () => panel.trimEnd();
