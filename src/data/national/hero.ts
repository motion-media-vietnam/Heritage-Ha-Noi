import ninhBinh from '../../assets/national/hero/ninh-binh-1920.webp?url';
import ninhBinhSmall from '../../assets/national/hero/ninh-binh-720.webp?url';
import hanoi from '../../assets/national/hero/hanoi-autumn-1920.webp?url';
import hanoiSmall from '../../assets/national/hero/hanoi-autumn-720.webp?url';
import foodTour from '../../assets/national/hero/hai-phong-food-tour.png?url';
import type { NationalPhoto } from './assets';
import type { Localized } from './locale';

export const ninhBinhPhoto: NationalPhoto = {
  src: ninhBinh, small: ninhBinhSmall, width: 1920, height: 1278,
  alt: ['Thuyền nhỏ dưới vách núi đá trong ánh sáng dịu ở Ninh Bình', 'Small boats beneath limestone cliffs in soft light in Ninh Bình'],
};

interface HeroSlide {
  photo: NationalPhoto;
  caption: Localized;
  foodTour?: {
    href: string;
    download: string;
    ios: string;
    android: string;
    button: { x: number; y: number; width: number; height: number };
  };
}

const haiphongUrl = 'https://heritage-haiphong-imap.minhtudo.chatgpt.site/haiphong/';

export const heroSlides: HeroSlide[] = [
  {
    photo: ninhBinhPhoto,
    caption: ['Ninh Bình · Miền Bắc', 'Ninh Bình · Northern Vietnam'],
  },
  {
    photo: { src: hanoi, small: hanoiSmall, width: 1920, height: 1281, alt: ['Lá vàng trước Tháp Rùa và hồ Hoàn Kiếm trong sương nhẹ', 'Golden leaves framing Turtle Tower and Hoàn Kiếm Lake in light mist'] },
    caption: ['Hà Nội · Sắc thu bên hồ', 'Hanoi · Autumn by the lake'],
  },
  {
    photo: {
      src: foodTour, small: foodTour, width: 1916, height: 821,
      alt: [
        'Hải Phòng Food Tour. Một chạm, trọn vị đất Cảng. Khám phá bản đồ ẩm thực cùng Smart Hải Phòng. Cài app ngay, nhận voucher miễn phí.',
        'Hải Phòng Food Tour. Explore the city’s food map with Smart Hải Phòng. Install the app to receive a free voucher.',
      ],
    },
    caption: ['Khám phá Hải Phòng Food Tour', 'Explore Hải Phòng Food Tour'],
    foodTour: {
      href: haiphongUrl,
      // The destination's download section offers both stores and QR codes.
      download: haiphongUrl + '#download',
      ios: 'https://apps.apple.com/vn/app/id6651835939',
      android: 'https://play.google.com/store/apps/details?id=vn.vnpt.digo.vncitizens.tphaiphong',
      // Red button only, in the original artwork's 1916 × 821 coordinate space.
      button: { x: 114, y: 505, width: 403, height: 78 },
    },
  },
];
