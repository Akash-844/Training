import type { RentalItem } from "../app/components/home/CategoriesSection";

export const sportsItems: RentalItem[] = [
  {
    id: 1,
    name: "Bicycles",
    image: "/images/categories/fitness.jpg"
  },
  {
    id: 2,
    name: "Cardio machines",
    image: "/images/categories/fitness.jpg"
  },
  {
    id: 3,
    name: "Strength training",
    image: "/images/categories/fitness.jpg"
  },
  {
    id: 4,
    name: "Racquet sports",
    image: "/images/categories/fitness.jpg"
  }
];

export const cameraItems: RentalItem[] = [
  {
    id: 1,
    name: "Mirrorless cameras",
    image: "/images/categories/drone.jpg"
  },
  {
    id: 2,
    name: "DSLR cameras",
    image: "/images/categories/drone.jpg"
  },
  {
    id: 3,
    name: "Lenses",
    image: "/images/categories/drone.jpg"
  },
  {
    id: 4,
    name: "Action & 360 cameras",
    image: "/images/categories/drone.jpg"
  }
];

export const ethnicWearItems: RentalItem[] = [
  {
    id: 1,
    name: "Lehengas",
    image: "/images/categories/ethics.jpg"
  },
  {
    id: 2,
    name: "Sherwanis",
    image: "/images/categories/ethics.jpg"
  },
  {
    id: 3,
    name: "Sarees",
    image: "/images/categories/ethics.jpg"
  },
  {
    id: 4,
    name: "Kurta sets",
    image: "/images/categories/ethics.jpg"
  }
];

export const audioItems: RentalItem[] = [
  {
    id: 1,
    name: "Speakers",
    image: "/images/categories/sound.jpg"
  },
  {
    id: 2,
    name: "Projectors",
    image: "/images/categories/sound.jpg"
  },
  {
    id: 3,
    name: "Microphones",
    image: "/images/categories/sound.jpg"
  },
  {
    id: 4,
    name: "Home theatre",
    image: "/images/categories/sound.jpg"
  }
];

export const gamingItems: RentalItem[] = [
  {
    id: 1,
    name: "PlayStation",
    image: "/images/categories/ps5.jpeg"
  },
  {
    id: 2,
    name: "Xbox",
    image: "/images/categories/ps5.jpeg"
  },
  {
    id: 3,
    name: "VR headsets",
    image: "/images/categories/ps5.jpeg"
  },
  {
    id: 4,
    name: "Gaming accessories",
    image: "/images/categories/ps5.jpeg"
  }
];

export const musicItems: RentalItem[] = [
  {
    id: 1,
    name: "Guitars",
    image: "/images/categories/musical.jpg"
  },
  {
    id: 2,
    name: "Keyboards",
    image: "/images/categories/musical.jpg"
  },
  {
    id: 3,
    name: "Drums",
    image: "/images/categories/musical.jpg"
  },
  {
    id: 4,
    name: "Violins",
    image: "/images/categories/musical.jpg"
  }
];

export const categorySections = [
  {
    id: 1,
    title: "Sports & fitness",
    count: 159,
    items: sportsItems
  },
  {
    id: 2,
    title: "Cameras & drones",
    count: 158,
    items: cameraItems
  },
  {
    id: 3,
    title: "Ethnic Wear",
    count: 85,
    items: ethnicWearItems
  },
  {
    id: 4,
    title: "Audio & video",
    count: 120,
    items: audioItems
  },
  {
    id: 5,
    title: "Gaming",
    count: 75,
    items: gamingItems
  },
  {
    id: 6,
    title: "Musical instruments",
    count: 60,
    items: musicItems
  }
];
