import mitt from "mitt";

type Events = {
    
}

const EventBus = mitt<Events>();
export default EventBus;