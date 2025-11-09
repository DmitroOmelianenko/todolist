import styled from "styled-components";

const Box = styled.div`
display: flex;
justify-content: space-between;
border-top: 1px solid white;
padding-top: 15px;
margin-top: 10px;
color: white;
`

const Count = styled.span`
color: white;
font-weight: 600;
`

function Info({ total, completed}) {
  return (
    <Box>
      <div>Завданнь: <Count>{total}</Count></div>
      <div>Виконано: <Count>{completed}</Count></div>
    </Box>
  )
}




export default Info;