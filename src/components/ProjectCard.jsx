
function ProjectCard(props) {
    return (
        <div>
            <h3>{props.name}</h3>
            <p>{props.status}</p>
        </div>
    );
}

export default ProjectCard;
