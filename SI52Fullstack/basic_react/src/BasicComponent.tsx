import MyButton from "./components/ui/Button";

function BasicComponent() {
  return (
    <>
      <MyButton className="btn-success">Success</MyButton>
      <MyButton className="btn-warning">Warning</MyButton>
      <MyButton className="btn-danger">Danger</MyButton>
    </>
  );
}

export default BasicComponent;
