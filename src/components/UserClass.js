import React from 'react'

class UserClass extends React.Component {
  constructor (props) {
    super(props)
    this.state= {
        count:0,
    }
  }
  render () {
    return (
      <div className='user-card'>
       <h1>Count:{this.state.count} </h1>
        <button onClick ={()=>{
            this.setState({
                count: this.state.count+1,
            });
        }}>Count Increment </button>
        <h2>Name: Prathyusha Reddy</h2>
        <h3>Location : {this.props.location}</h3>
        <h4>Contact : prathysuhachalla6@gmail.com</h4>
        <h5>{this.props.name}</h5>
      </div>
    )
  }
}

export default UserClass
