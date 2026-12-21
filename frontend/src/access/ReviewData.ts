import env from "../util/Injected";

export const milkOptions = ['', 'oat milk', 'milk', 'pistachio milk', 'banana oat milk', 'almond milk', 'soy milk'] as const;
export const tempOptions = ['hot', 'iced', 'frozen'] as const;
export type Milky = typeof milkOptions[number];
export type Temperature = typeof tempOptions[number];
//JSON payload for review data
export type ReviewData = {
  id: string;
  location_id: string;
  order: string;
  picture_url: string;
  milk: Milky;
  temp: Temperature;
  rating: number;
  description: string;
  date: Date;
};

//Typeguard for reviews
export function isReview(data: unknown): data is ReviewData {
  return typeof data == "object" && data !== null && "id" in data;
}

//Response from add review action
type AddReviewOutput = {
    id: string,
    presigned_url: string | undefined
}

function isAddReview(data: unknown): data is AddReviewOutput {
    return typeof data == "object" && data !== null && "id" in data;
}

//Retrieve data for review with the given id
export async function retrieveReview(id: string): Promise<ReviewData | null> {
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

//Add a new review to server, returning the new object if successful
export async function addReview(
    review: ReviewData,
    image: File,
    token: string
): Promise<string | null> {
    //Construct URL
    const url = new URL(env.api_url + "/review");

    //Stringify new review body and send it over, or return null if it fails.
    return fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(review),
    })
        .then((response) => response.json())
        .then((response) => {
            if(!isAddReview(response)) {
                return Promise.reject("addReview failed to add the review.");
            }

            //Issue a PUT request if presigned URL is present
            if(response.presigned_url) {
                fetch(response.presigned_url, {
                    method: "PUT",
                    headers: {
                        "Content-Type": image.type
                    },
                    body: image
                })
            }
            
            return response.id
        })
        .catch((reason) => {
            console.log(reason);
            return null;
        });
}
