import "./App.css";
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Nav from "react-bootstrap/Nav";

function SecondSection(props) {
    const projects = props.Data.map((project) => {
        return (

            <div key={project.id} className="col-12 col-md-4 p-2">
                <Card className="project-card">
                    <Card.Img className="project-card-image" variant="top" src={project.img} />
                    <Card.Body className="project-card-body">
                        <Card.Title>{project.cardTitle}</Card.Title>
                        <Card.Text>{project.description}</Card.Text>
                        <Nav className="project-card-actions">
                            <Nav.Link href={project.URL} target="_blank">
                                <Button>Check it out</Button>
                            </Nav.Link>
                        </Nav>

                    </Card.Body>
                </Card>
            </div>

        )
    })
    return (
        <div id="second-section">
            <div className="container ">
                <div className="row  justify-content-center ">
                    <div className="text-light fs-3 m-4">
                        <h2 id="sample">Sample of work & React projects Links</h2>
                    </div>
                    {projects}
                </div>
            </div>

        </div>
    )
}

export default SecondSection;