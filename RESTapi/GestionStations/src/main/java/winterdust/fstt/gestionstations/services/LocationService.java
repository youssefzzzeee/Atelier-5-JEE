package winterdust.fstt.gestionstations.services;

import winterdust.fstt.gestionstations.entities.Location;
import winterdust.fstt.gestionstations.repositories.LocationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class LocationService {
    @Autowired
    private LocationRepository locationRepository;

    public List<Location> fetchAllLocations() {
        return locationRepository.findAll();
    }

    public Optional<Location> fetchLocationById(Long id) {
        return locationRepository.findById(id);
    }

    public Location createLocation(Location location) {
        return locationRepository.save(location);
    }

    public Location modifyLocation(Long id, Location locationData) {
        Location location = locationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Location not found with id: " + id));
        
        location.setLocationName(locationData.getLocationName());
        location.setCity(locationData.getCity());
        location.setAddress(locationData.getAddress());
        
        return locationRepository.save(location);
    }

    public void removeLocation(Long id) {
        locationRepository.deleteById(id);
    }
}

