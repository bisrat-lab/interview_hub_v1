import CodeChallenge from "@/components/CodeChallenge";
import { CodeChallengeData } from "@/constants";


const CodeChallengePage = () => {
  return (
    <div className="container max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
     
      <CodeChallenge challenges={CodeChallengeData} />
    </div>
  );
};

export default CodeChallengePage;