import styled from 'styled-components';

function InlineEx5() {
    const Div = styled.div`
        margin: 20px;
        border: 5px dashed green;
        &:hover {
            background-color: ${props => props.hoverColor};
        }
    `;

    const Title = styled.h1`
        font-family: Arial;
        font-size: 35px;
        text-align: center;
        color: palevioletred;
    `;

    const Paragraph = styled.p`
        font-size: 25px;
        text-align: center;
        background-color: lightgreen;
    `;

    return (
        <div>
            <Title>Styled Component Example</Title>
            <Div hoverColor="orange">
                <Paragraph>Hello React!!</Paragraph>
            </Div>
        </div>
    );
}

export default InlineEx5;
