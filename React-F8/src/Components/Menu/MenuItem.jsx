// dung destructuring
const MenuItem = ({ value }) => {
  return (
    <div className="flex flex-col gap-2">
      {/* <h3 className="text-xl font-bold">{name}</h3> */}
      <p className="font-bold text-red-500">{value}</p>
    </div>
  );
};

export default MenuItem;
// code tren tuong duong voi
// function MenuItem(props) {
//   return (
//     <div className="flex flex-col gap-2">
//       {/* <h3 className="text-xl font-bold">{name}</h3> */}
//       <p className="font-bold text-red-500">{props.value}</p>
//     </div>
//   );
// }
