package com.example.rsvp.controller;

import com.example.rsvp.dto.RsvpRequest;
import com.example.rsvp.entity.Attendee;
import com.example.rsvp.entity.Event;
import com.example.rsvp.repository.AttendeeRepository;
import com.example.rsvp.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")

public class RsvpController {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private AttendeeRepository attendeeRepository;

    @PostMapping("/rsvp")
    public String rsvp(@RequestBody RsvpRequest request) {

        if (request.getName() == null || request.getName().trim().isEmpty()) {
            return "Name is required!";
        }

        Event event = eventRepository.findById(request.getEventId()).orElse(null);

        if (event == null) {
            return "Event not found";
        }

        Attendee attendee = new Attendee();
        attendee.setName(request.getName());
        attendee.setEvent(event);

        attendeeRepository.save(attendee);

        return "RSVP successful!";
    }
    
    @GetMapping("/events")
    public List<Event> getEvents() {
        return eventRepository.findAll();
    }

    @GetMapping("/attendees")
    public List<Attendee> getAttendees() {
        return attendeeRepository.findAll();
    }
}