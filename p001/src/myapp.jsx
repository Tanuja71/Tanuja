import React, { Component } from 'react';
import './Myapp.css';

class Myapp extends Component {
    render() {
        return (
            <div className='myInfo'>
                <img className='photo' src='/myphoto.png' alt='photo' />
                <table>
                    <tr>
                        <td><label>Name</label></td>
                        <td><label>TANUJA G </label></td>
                    </tr>
                    <tr>
                        <td><label>Program</label></td>
                        <td><label>B.Tech. - CSE</label></td>
                    </tr>
                    <tr>
                        <td><label>Mobile No.</label></td>
                        <td><label>1234567890</label></td>
                    </tr>
                    <tr>
                        <td><label>Email ID</label></td>
                        <td><label>TANUJA GOLIVI @ 7172</label></td>
                    </tr>
                    <tr>
                        <td><label> COURSE NAME </label></td>
                        <td><lable> frontend devolopmaent </lable></td>
                    </tr>
                </table>
            </div>
        );
    }
}

export default Myapp;