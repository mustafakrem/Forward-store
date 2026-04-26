
export type PropertyCardProps = {
  name: string;
  tagline: string;
  image: string;
  price: number;
  category: string;
  country: string;
  id: string;

}



export type actionFunction = (
  prevState: any,
  formData: FormData
) => Promise<{ message: string }>;