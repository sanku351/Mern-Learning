
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// function App() {
//   // This box will hold the cat picture URL
//   const [pictureUrl, setPictureUrl] = useState(null);

//   // This runs when the app starts
//   useEffect(() => {
//     const fetchCatPicture = async () => {
//       try {
//         // Send a request to The Cat API
//         const response = await axios.get('https://api.thecatapi.com/v1/images/search');
//         // Get the picture URL from the first image in the response
//         const picture = response.data[0].url;
//         // Store the picture URL in the box
//         setPictureUrl(picture);
//       } catch (error) {
//         console.error('Error fetching cat picture:', error);
//       }
//     };

//     fetchCatPicture();
//   }, []);

//   return (
//     <div>
//       {pictureUrl ? (
//         <img src={pictureUrl} alt="A cute cat" />
//       ) : (
//         <p>Loading cat picture...</p>
//       )}
//     </div>
//   );
// }

// export default App;


import React, { useState } from 'react';
import { useQuery } from 'react-query';

function App() {
  const { isLoading, error, data } = useQuery('catPicture', async () => {
    const response = await axios.get('https://api.thecatapi.com/v1/images/search');
    return response.data[0].url;
  });

  return (
    <div>
      {isLoading ? (
        <p>Loading cat picture...</p>
      ) : error ? (
        <p>Error fetching cat picture: {error.message}</p>
      ) : (
        <img src={data} alt="A cute cat" />
      )}
    </div>
  );
}

export default App;
