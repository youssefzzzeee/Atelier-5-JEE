package winterdust.fstt.gestionstations.services;

import winterdust.fstt.gestionstations.entities.PriceRecord;
import winterdust.fstt.gestionstations.entities.Location;
import winterdust.fstt.gestionstations.entities.Fuel;
import winterdust.fstt.gestionstations.repositories.PriceRecordRepository;
import winterdust.fstt.gestionstations.repositories.LocationRepository;
import winterdust.fstt.gestionstations.repositories.FuelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class PriceRecordService {
    @Autowired
    private PriceRecordRepository priceRecordRepository;
    
    @Autowired
    private LocationRepository locationRepository;
    
    @Autowired
    private FuelRepository fuelRepository;

    public List<PriceRecord> fetchAllPriceRecords() {
        return priceRecordRepository.findAll();
    }

    public Optional<PriceRecord> fetchPriceRecordById(Long id) {
        return priceRecordRepository.findById(id);
    }

    public List<PriceRecord> fetchPriceRecordsByLocationId(Long locationId) {
        return priceRecordRepository.findByLocationLocationId(locationId);
    }

    public List<PriceRecord> fetchPriceRecordsByFuelId(Long fuelId) {
        return priceRecordRepository.findByFuelFuelId(fuelId);
    }

    public List<PriceRecord> fetchPriceRecordsByLocationAndFuel(Long locationId, Long fuelId) {
        return priceRecordRepository.findByLocationIdAndFuelId(locationId, fuelId);
    }

    public PriceRecord createPriceRecord(PriceRecord priceRecord) {
        Location location = locationRepository.findById(priceRecord.getLocation().getLocationId())
                .orElseThrow(() -> new RuntimeException("Location not found with id: " + priceRecord.getLocation().getLocationId()));
        Fuel fuel = fuelRepository.findById(priceRecord.getFuel().getFuelId())
                .orElseThrow(() -> new RuntimeException("Fuel not found with id: " + priceRecord.getFuel().getFuelId()));
        
        priceRecord.setLocation(location);
        priceRecord.setFuel(fuel);
        
        return priceRecordRepository.save(priceRecord);
    }

    public PriceRecord modifyPriceRecord(Long id, PriceRecord priceRecordData) {
        PriceRecord priceRecord = priceRecordRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("PriceRecord not found with id: " + id));
        
        priceRecord.setRecordDate(priceRecordData.getRecordDate());
        priceRecord.setPrice(priceRecordData.getPrice());
        
        if (priceRecordData.getLocation() != null && priceRecordData.getLocation().getLocationId() != null) {
            Location location = locationRepository.findById(priceRecordData.getLocation().getLocationId())
                    .orElseThrow(() -> new RuntimeException("Location not found with id: " + priceRecordData.getLocation().getLocationId()));
            priceRecord.setLocation(location);
        }
        
        if (priceRecordData.getFuel() != null && priceRecordData.getFuel().getFuelId() != null) {
            Fuel fuel = fuelRepository.findById(priceRecordData.getFuel().getFuelId())
                    .orElseThrow(() -> new RuntimeException("Fuel not found with id: " + priceRecordData.getFuel().getFuelId()));
            priceRecord.setFuel(fuel);
        }
        
        return priceRecordRepository.save(priceRecord);
    }

    public void removePriceRecord(Long id) {
        priceRecordRepository.deleteById(id);
    }
}

