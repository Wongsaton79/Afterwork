import kungChaeNamPlaImg from '../assets/images/kung_chae_nam_pla_1797482751317.jpg';
import mooManaoImg from '../assets/images/moo_manao_1797482751235.jpg';
import comboMooKungImg from '../assets/images/combo_moo_kung_1797482752329.jpg';
import sukiHaengMooImg from '../assets/images/suki_haeng_moo_1797482756106.jpg';
import sukiHaengKungImg from '../assets/images/suki_haeng_kung_1797482754519.jpg';
import sukiHaengRuamImg from '../assets/images/suki_haeng_ruam_1797482754132.jpg';

export type DishPresetKey =
  | 'preset:kung_chae_nam_pla'
  | 'preset:moo_manao'
  | 'preset:combo_moo_kung'
  | 'preset:suki_haeng_moo'
  | 'preset:suki_haeng_kung'
  | 'preset:suki_haeng_ruam';

export const DISH_PRESET_IMAGES: Record<DishPresetKey, string> = {
  'preset:kung_chae_nam_pla': kungChaeNamPlaImg,
  'preset:moo_manao': mooManaoImg,
  'preset:combo_moo_kung': comboMooKungImg,
  'preset:suki_haeng_moo': sukiHaengMooImg,
  'preset:suki_haeng_kung': sukiHaengKungImg,
  'preset:suki_haeng_ruam': sukiHaengRuamImg,
};

export const DISH_IMAGE_OPTIONS: { key: DishPresetKey; label: string; src: string }[] = [
  { key: 'preset:kung_chae_nam_pla', label: 'กุ้งแช่น้ำปลา', src: kungChaeNamPlaImg },
  { key: 'preset:moo_manao', label: 'หมูมะนาว', src: mooManaoImg },
  { key: 'preset:combo_moo_kung', label: 'ชุดรวมหมู+กุ้ง', src: comboMooKungImg },
  { key: 'preset:suki_haeng_moo', label: 'สุกี้แห้งหมู', src: sukiHaengMooImg },
  { key: 'preset:suki_haeng_kung', label: 'สุกี้แห้งกุ้ง', src: sukiHaengKungImg },
  { key: 'preset:suki_haeng_ruam', label: 'สุกี้แห้งรวม', src: sukiHaengRuamImg },
];

/**
 * Maps a Thai dish name to its closest stable preset key
 */
export const getPresetKeyForDishName = (name: string): DishPresetKey => {
  const norm = (name || '').toLowerCase();

  // ชุดรวมหมู+กุ้ง (check combo BEFORE single pork/shrimp)
  if (
    !norm.includes('สุกี้') &&
    ((norm.includes('รวม') || norm.includes('ชุดรวม')) && (norm.includes('หมู') || norm.includes('กุ้ง'))) ||
    (norm.includes('หมู') && norm.includes('กุ้ง') && !norm.includes('สุกี้'))
  ) {
    return 'preset:combo_moo_kung';
  }

  // สุกี้แห้ง / สุกี้น้ำ
  if (norm.includes('สุกี้')) {
    if (norm.includes('รวม') || norm.includes('ทะเล') || (norm.includes('หมู') && norm.includes('กุ้ง'))) {
      return 'preset:suki_haeng_ruam';
    }
    if (norm.includes('กุ้ง') || norm.includes('หมึก')) {
      return 'preset:suki_haeng_kung';
    }
    return 'preset:suki_haeng_moo';
  }

  // กุ้งแช่น้ำปลา
  if (norm.includes('กุ้งแช่') || norm.includes('กุ้ง')) {
    return 'preset:kung_chae_nam_pla';
  }

  // หมูมะนาว
  if (norm.includes('หมูมะนาว') || norm.includes('มะนาว') || norm.includes('หมู')) {
    return 'preset:moo_manao';
  }

  // Default authentic signature Thai dish
  return 'preset:combo_moo_kung';
};

/**
 * Resolves any stored menu image string (preset key, legacy Unsplash mockup URL, or empty)
 * into a working bundled local image URL, while preserving custom user-uploaded URLs.
 */
export const resolveMenuImage = (name: string, savedImage?: string): string => {
  const trimmed = (savedImage || '').trim();

  if (trimmed && trimmed in DISH_PRESET_IMAGES) {
    return DISH_PRESET_IMAGES[trimmed as DishPresetKey];
  }

  // Replace empty strings or legacy generic Unsplash stock mockups with our authentic generated dish photos
  const isLegacyStock =
    !trimmed ||
    trimmed.includes('images.unsplash.com') ||
    trimmed.includes('picsum.photos') ||
    trimmed.startsWith('/assets/') ||
    trimmed.startsWith('/Afterwork/assets/');

  if (isLegacyStock) {
    const key = getPresetKeyForDishName(name);
    return DISH_PRESET_IMAGES[key];
  }

  // Keep user-supplied custom URL or data URL
  return trimmed;
};

export const DEFAULT_FALLBACK_DISH_IMAGE = comboMooKungImg;
