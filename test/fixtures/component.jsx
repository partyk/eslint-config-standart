import React from 'react';
import ReactDOM from 'react-dom';
import Item from './Item';

export class Component extends React.Component {
    componentWillMount() {
        this.state.ready = true;
    }

    componentDidMount() {
        if (this.isMounted()) {
            ReactDOM.findDOMNode(this);
        }
    }

    render() {
        return <Item ref="item" children="text"></Item>;
    }
}

export class Empty extends React.Component {
    render() {}
}

export const list = [1, 2].map((x) => <Item value={x} />);
export const flag = <Item visible={true} />;
export const twice = <Item id="a" id="b" />;
export const link = <a target="_blank" href="https://example.com">x</a>;
export const comment = <div>// text</div>;
export const danger = <div dangerouslySetInnerHTML={{__html: 'x'}}>child</div>;
export const handler = <Item onChange={this.doChange} />;
export const fragment = <React.Fragment><Item /></React.Fragment>;
export const unknown = <Unknown />;
export const mounted = ReactDOM.render(<Item />, document.body);
