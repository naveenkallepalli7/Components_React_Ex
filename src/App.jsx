
import MyComponent from "./components/MyComponent";
import TaskComponent from "./components/TaskComponent";
//we cannot write multiple components so we use <> </> to wrap the components
function App() {
    return <>
      <h1>App component</h1>
      <MyComponent />
      <TaskComponent />
    </>
}
export default App;