let cameraStream = null;

export const getCameraStream = () => cameraStream;
export const setCameraStream = (stream) => { cameraStream = stream; };
export const clearCameraStream = () => { cameraStream = null; };