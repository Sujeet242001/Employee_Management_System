import React from 'react';

const FooterComponent = () => {
  const year = new Date().getFullYear();

  return (
    <footer className='footer bg-dark text-white text-center py-3 mt-4'>
      <span>All rights reserved © {year} by SK</span>
    </footer>
  );
};

export default FooterComponent;



// import React from 'react'

// const FooterComponent = () => {
//   return (
//     <div>
//       <footer className='footer'>
//          <span>All rights reversed 2026  by sk</span>
//       </footer>
//     </div>
//   )
// }

// export default FooterComponent
