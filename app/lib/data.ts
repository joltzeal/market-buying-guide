import fs from 'fs';
import path from 'path';

export interface Item {
  name: string;
  slogan: string;
  explanation: string;
  img_correct: string;
  img_incorrect: string;
}

export interface Category {
  category_name: string;
  category_id: string;
  items: Item[];
}

export interface BuyingGuideData {
  buying_guide_data: Category[];
}

export async function getBuyingGuideData(): Promise<BuyingGuideData> {
  const filePath = path.join(process.cwd(), 'app/data.json');
  const fileContents = await fs.promises.readFile(filePath, 'utf8');
  return JSON.parse(fileContents);
}
