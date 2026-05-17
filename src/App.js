
import './App.css';
import Header from './Header';
import Post from './Post';
import SideMenu from './SideMenu';


function App() {
  return (
    <div className='App'>
   <Header/>
   {/* posts and side menu container  */}
   <div style={{ display:"flex", justifyContent:"center"}}>
   <div style={{width:"70%", display:"flex" }}>
   {/* post contaier */}
   <div style={ {width:"60%"}}>
   <Post/>
   <Post/>
   <Post/>
   <Post/>
   <Post/>
   <Post/>
   </div>
   {/* sidemenu container */}
   <div style={{width:"40%"}}>
     <SideMenu/>
   </div>
   </div>
</div>
</div>
  );
}

export default App;
