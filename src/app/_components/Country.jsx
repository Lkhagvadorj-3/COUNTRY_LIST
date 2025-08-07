export const Country = (props) => {
  return (
    <div className="w-[350px] h-[200px] border">
      <img src={props.flagUrl} className="w-full h-full"></img>
      <span> {props.name}</span>
    </div>
  );
};
