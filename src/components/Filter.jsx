import styled from "styled-components";
import { Component } from "react";

const input = styled.input`
width: 100%;
padding: 10px 12px;
background: grey;
border: 1px solid white;
color: white;
border-radius: 8px;
font-size: 1rem;

&:focus {
outline: none;
border-color: white;
}

`

class Filter extends Component {
    filterChange = (e) => {
        this.props.onChange(e.target.value);
    };

    render() {

        return 

        const { value } = this.props;

          <input 
        type="text"
        placeholder="Пошук"
        value={value}
        onChange={this.filterChange}
        />;
    }
}


export default Filter;