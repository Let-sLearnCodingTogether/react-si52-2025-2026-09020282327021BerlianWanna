function SayHello() {
  return <>HELLO REACT JS</>
}

// contoh react component
function App() {
  return <> 
  {/* react fragment */}
  <SayHello/>
  <SayHello/>
  <SayHello/>
  <SayHello/> 
  <div>REACT JS</div>
  <div>REACT JS</div>
  </>
}

export default App