import env from "../util/Injected";

//JSON payload for review data
export type ReviewData = {
  id: number;
  location_id: number;
  order: string;
  picture_url: string;
  coffee_type: string;
  milk: string;
  temp: string;
  rating: number;
  description: string;
  date: Date;
};

//Typeguard for reviews
export function isReview(data: unknown): data is ReviewData {
  return typeof data == "object" && data !== null && "id" in data;
}

//Retrieve data for review with the given id
export async function retrieveReview(id: number): Promise<ReviewData | null> {
  const url = new URL(env.api_url + `/review/${id}`);
  return await fetch(url)
      .then((value) => value.json())
      .then((reviewObj) => {
          if (isReview(reviewObj)) {
              //Convert date timestamp to a Date object
              reviewObj.date = new Date(reviewObj.date);

              return reviewObj;
          } else {
              return null;
          }
      }).catch((_) => null)
}
