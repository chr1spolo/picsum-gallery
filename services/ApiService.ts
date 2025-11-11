import Config from "@/constants/Config";
import { Image } from "@/types/Images";

const PicsumAPI = {
  baseUrl: Config.API_URL_IMAGES,

  async fetchImages(page = 1, limit = 30): Promise<Image[]> {
    try {
      const response = await fetch(
        `${this.baseUrl}/v2/list?page=${page}&limit=${limit}`
      );
      console.log(`API Response Status: ${response.status}`);
      console.log(`${this.baseUrl}/v2/list?page=${page}&limit=${limit}`);
      console.log(`API Response Headers: ${JSON.stringify(response.headers)}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching images:", error);
      return [];
    }
  },

  getImageUrl(id: string, width: number = 400, height: number = 400): string {
    return `${this.baseUrl}/id/${id}/${width}/${height}`;
  },

  getThumbnailUrl(
    id: string,
    width: number = 200,
    height: number = 200
  ): string {
    return `${this.baseUrl}/id/${id}/${width}/${height}`;
  },
};

export default PicsumAPI;
