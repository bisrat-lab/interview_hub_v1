import CodeChallenge from "@/components/CodeChallenge";
import { CodeChallengeData } from "@/constants";


const CodeChallengePage = () => {
  return (
    <div  className="bg-gray-10 dark:bg-slate-900">
     <div className=" py-4 max-w-7xl mx-auto ">

      <CodeChallenge challenges={CodeChallengeData} />
     </div>
    </div>
  );
};

export default CodeChallengePage;