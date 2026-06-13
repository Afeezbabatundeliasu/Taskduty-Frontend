import { useNavigate } from 'react-router-dom'
import NavB from '../Universal/NavB';
import Cute from '../../assets/Cute.png'; 

const CoverP = () => {
  const navigate = useNavigate();

  const handleGoToMyTasks = () => {
    navigate('/TaskP');
  };

  return (
    <div>
      <NavB/>
      <div className="container mx-auto w-11/12">
        <div className="flex flex-row justify-center items-center gap-58 pt-12">
          <div className="flex flex-col justify-center items-start gap-5">
            <h2 className="font-[Signika-Negative] font-medium text-[#292929] text-[40px] leading-[100%] tracking-normal w-120">
              Manage your Tasks on{" "}
              <span className="font-[Signika-Negative] font-medium text-[#974FD0] text-[40px] leading-[100%] tracking-normal">
                TaskDuty
              </span>
            </h2>
            <p className="font-[Signika-Negative] font-regular text-[#737171] text-[20px] leading-[100%] tracking-normal w-133.75">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Non tellus, sapien, morbi ante nunc euismod ac felis ac. Massa et, at platea tempus duis non eget. Hendrerit tortor fermentum bibendum mi nisl semper porttitor. Nec accumsan.
            </p>
            <button
              type="button"
              onClick={handleGoToMyTasks}
              className="bg-[#974FD0] py-2.5 px-5.80 rounded-lg"
            >
              <p className="font-[Signika-Negative] font-medium text-[#FAF9FB] text-[20px] leading-[100%] tracking-normal">
                Go to My Tasks
              </p>
            </button>
          </div>
          <div>
            <img className="w-[418.56px] h-[396.2px]" src={Cute} alt="Cute" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoverP;