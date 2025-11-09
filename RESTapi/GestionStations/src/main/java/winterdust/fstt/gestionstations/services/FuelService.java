package winterdust.fstt.gestionstations.services;

import winterdust.fstt.gestionstations.entities.Fuel;
import winterdust.fstt.gestionstations.repositories.FuelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class FuelService {
    @Autowired
    private FuelRepository fuelRepository;

    public List<Fuel> fetchAllFuels() {
        return fuelRepository.findAll();
    }

    public Optional<Fuel> fetchFuelById(Long id) {
        return fuelRepository.findById(id);
    }

    public Fuel createFuel(Fuel fuel) {
        return fuelRepository.save(fuel);
    }

    public Fuel modifyFuel(Long id, Fuel fuelData) {
        Fuel fuel = fuelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Fuel not found with id: " + id));
        
        fuel.setFuelName(fuelData.getFuelName());
        fuel.setFuelDescription(fuelData.getFuelDescription());
        
        return fuelRepository.save(fuel);
    }

    public void removeFuel(Long id) {
        fuelRepository.deleteById(id);
    }
}

