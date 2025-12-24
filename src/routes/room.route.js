const express = require('express');
const app = express.Router();
const controller = require('../controllers/room.controller');

app.get('/', controller.getRooms);

app.get('/q/capacity/:capacity', controller.getRoomsByCapacity)

app.get('/q/capacity/:min/:max', controller.getRoomsByCapacityRange);

app.get('/q/projection',controller.getProjection)

app.get('/q/not-building', controller.qNotBuilding);

app.get('/report/active-capacity', controller.reportActiveCapacity)

app.get('/q/sort', controller.qSort);

app.get('/report/building-roomlist',controller.reportBuildingRoomList)

app.get('/:id', controller.getRoomById);

app.post('/', controller.createRoom);

app.put('/:id', controller.updateRoom);

app.delete('/:id', controller.deleteRoom);

module.exports = app;
