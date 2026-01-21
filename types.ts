
export enum ShadowType {
  NONE = 'none',
  SMALL = 'small',
  MEDIUM = 'medium',
  LARGE = 'large'
}

export interface BackgroundPreset {
  id: string;
  name: string;
  type: 'solid' | 'gradient';
  colors: string[];
}

export interface EditorSettings {
  padding: number;
  borderRadius: number;
  shadow: ShadowType;
  backgroundId: string;
}

export const BACKGROUND_PRESETS: BackgroundPreset[] = [
  { id: 'white', name: 'White', type: 'solid', colors: ['#ffffff'] },
  { id: 'gray', name: 'Gray', type: 'solid', colors: ['#94a3b8'] },
  { id: 'black', name: 'Black', type: 'solid', colors: ['#0f172a'] },
  { id: 'sunset', name: 'Sunset', type: 'gradient', colors: ['#ff9a9e', '#fecfef'] },
  { id: 'ocean', name: 'Ocean', type: 'gradient', colors: ['#2af598', '#009efd'] },
  { id: 'midnight', name: 'Midnight', type: 'gradient', colors: ['#232526', '#414345'] },
  { id: 'candy', name: 'Candy', type: 'gradient', colors: ['#ee9ca7', '#ffdde1'] },
  { id: 'cosmic', name: 'Cosmic', type: 'gradient', colors: ['#6a11cb', '#2575fc'] }
];
