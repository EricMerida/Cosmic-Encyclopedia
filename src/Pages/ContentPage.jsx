import { useParams } from "react-router-dom";
import { cosmicData } from "../cosmicData";
import NavigateBackButton from "../components/NavigateBackButton";

function ContentPage() {
  const { category, id } = useParams();
  const item = cosmicData[category]?.find(obj => obj.id === id);

  if (!item) return <p>Content not found </p>;

  return (
    <div className="page-card">
      <h2>{item.title}</h2>
      <p>{item.content}</p>
      <NavigateBackButton />
    </div>
  );
}

export default ContentPage;
