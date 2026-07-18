import lighthouse from "../assets/images/lighthouse.svg";

const EmptyState = ({ descriptionText }) => {
  return (
    <div className="w-full">
      <div className="w-full flex gap-3 mx-auto text-center items-center justify-center">
        <img className="img-fluid" alt="Lighthouse" src={lighthouse} />
      </div>
      <p className="text-lg text-center font-semibold">Nothing Here Yet!</p>
      <p className="text-sm text-center mx-auto">{descriptionText}</p>
    </div>
  );
};

export default EmptyState;
