mmet

browser has javascript engine init , so it has all the super powers of js.
Q. what is cdn?
Q. what is crossorigin ?

i copied two cdn links
1. To take care of creeatereact element
2. Dom is to handle root fetching


npm -> package manager
package.json ->   configuration for npm


bundler -> webpack,parcel,veet -> it bundels or packages your app 

npm install -D parcel -> there are two types of packages avilable -> D means dev dependency

1.dev dependecy -> used during development
2.normal dependency -> used in production

caret and tilde ->

package.json and pacakage -lock.json -> lock -> keeps exact version of package.json

nodemodules -> contains all the code that we fetch from npm

    <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>  ---> CDN links

To include emoji's -> windows+.(period) 

#parcel
- Dev Build
- Local Server
- HMR = Hot module replacement 
- File Watching Algorithm - written in C++
- caching things -faster build - it gives you faster development experience (caching in .parcel-cache folder - files are binary)
- Image optimization
- Minification
- Bundling
- Compression
- Consistant Hashing
- Code Splitting
- Differential bundling - support older browsers
- Diagnostic
- Error handling - better error suggestions
- you can host your app on HTTPs
- Tree Shaking - remove unused code for you
- Different dev and prod bundels

browserslist 
- if the app is government app it should supportd all the older browser versions
- we can mention country specific also

npm start ->  means -> npm run start -> it internally(behind the seen) consider inside package.json 

// React.createElement -> ReactElement - JS object -> HTMLElement(render)
//JSX is not html inside javascript -> it is html like or XML like syntax

command: Remove-Item -Recurse -Force .parcel-cache -. It deletes the cache which is causing the issue
npx parcel build index.html

- JSX (transpiled before it reached the JS Engine) -> transpilation means conversion
-JSX => React.createElemnt -> ReactElement - Js Object => Html element(render)
transpilation is done by parcel
-babel -> open source javascript compiler
-use camelcase -> while using attributes in JSX
-if the code is in multile lines wrap it in () -> because jsx has to understand where jsx starts and where it is ending
todo -> install prettier , bracket pair coloriser,better comments
- React Component -> 
1.Class Based Components -> OLD way of writing code
2.Functiona Components -> New or latest way of writing code
-React Functional Component -> it is just a normal javascript function and it returns React Element
- Component composition -> one component inside another component is called as Component Composition
- {} -> any javascript code 

<div>
      //Header
      //Body
      //Footer
    </div>


- Not using keys (not acceptable) <<<<<<<< index as a key <<<<<<<<<< unique id (best practice)

Two types of Export/Import 

export default ComponentName;
import componentName from "path";


export const ComponentName ;
import {componentName} from "path";

- when we have to export multipe things use name export.

seperation of concern -> seperation project for BE,UI,DB,SMS,Email

We have Two Approaches to fetch and display the data:
1. Loads (page) as soon as the page loads - API As soon as the api responds - Render the UI
2. Loads (page) - render - API - Re-render

In React we always use second approach
- It gives better UX

What is Hook ?
- A normal javascript function
useEffect ->
1.it takes two arguments 
- callback functiom
- dependency array
-useEffect gets called whenever the component renders
-if no dependency array  => useEffect is called on every render
- if dependency arr is empty = [] => useeffect is called on intial render (just once)
- if dependency arr is [value] => called everytime btnName React is updated
useState:
- don't put state variable inside if-else condition , for loop and inside function body.
- whenever the state variable changes i.e setBtnName('val')  react re-renders the dom. (triggers reconciliation algorith or react fiber) 
- it will re-render the whole header component

const [btn,setBtn]= useState('Login);
Q. how const variable is getting updated ?
A:whenever the value chages react re-renders the dom and creates a new instance of btn (each value has its own instance)

- whenever state variables update , react triggers a reconciliation cycle(re-renders the component)



How to install react router ?

npm install react-router-dom

<outlet /> -> it will be replaced by the component

we should not anchor <a> tag , because it re-renders the entire page

There are two types of routing
1.client side routing
2.server side routing

functional based component : Its a normal js function which returns a peice of jsx
class based component : Its a normal js class which has render method and it returns a piece of jsx

- loading class based component is equals to creating an instance of a component.
- once after class is loaded constructor is called then render method gets called
- Never update state variable directly

- parent constructor - parent render - child construcotr - child render - child componentdidmount - parent componentdidcomut


Higher order component -> it is a function and takes a component as an input enhances it and returns a component.


Two types of layers:
1.Data Layer
2.UI Layer


# Redux Toolkit
- Install Redux Toolkit and React Redux with `npm install @reduxjs/toolkit react-redux`
- Build our store
- Connect our store to our app
- Slice (cartSlice)
- dispatch(action)
- selector

# Types of testing (developer)
- Unit Testing 
- Integration Testing
- End to End Testing - e2e testing

#Setting up testing in our app
- install react testing library
- install jest
- installed Babel dependencies
- configure Babel
- configure parcel config file to disable default babel configuration
- Jest configuration