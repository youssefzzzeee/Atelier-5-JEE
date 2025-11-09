package winterdust.fstt.gestionstations.controllers;

import winterdust.fstt.gestionstations.entities.PriceRecord;
import winterdust.fstt.gestionstations.services.PriceRecordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/prices")
@CrossOrigin(origins = "http://localhost:4200")
public class PriceRecordController {
    @Autowired
    private PriceRecordService priceRecordService;

    @GetMapping
    public ResponseEntity<List<PriceRecord>> fetchAllPriceRecords() {
        List<PriceRecord> priceRecords = priceRecordService.fetchAllPriceRecords();
        return ResponseEntity.ok(priceRecords);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PriceRecord> fetchPriceRecordById(@PathVariable Long id) {
        return priceRecordService.fetchPriceRecordById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/location/{locationId}")
    public ResponseEntity<List<PriceRecord>> fetchPriceRecordsByLocation(@PathVariable Long locationId) {
        List<PriceRecord> priceRecords = priceRecordService.fetchPriceRecordsByLocationId(locationId);
        return ResponseEntity.ok(priceRecords);
    }

    @GetMapping("/fuel/{fuelId}")
    public ResponseEntity<List<PriceRecord>> fetchPriceRecordsByFuel(@PathVariable Long fuelId) {
        List<PriceRecord> priceRecords = priceRecordService.fetchPriceRecordsByFuelId(fuelId);
        return ResponseEntity.ok(priceRecords);
    }

    @GetMapping("/location/{locationId}/fuel/{fuelId}")
    public ResponseEntity<List<PriceRecord>> fetchPriceRecordsByLocationAndFuel(
            @PathVariable Long locationId,
            @PathVariable Long fuelId) {
        List<PriceRecord> priceRecords = priceRecordService.fetchPriceRecordsByLocationAndFuel(locationId, fuelId);
        return ResponseEntity.ok(priceRecords);
    }

    @PostMapping
    public ResponseEntity<PriceRecord> addPriceRecord(@RequestBody PriceRecord priceRecord) {
        try {
            PriceRecord newPriceRecord = priceRecordService.createPriceRecord(priceRecord);
            return ResponseEntity.status(HttpStatus.CREATED).body(newPriceRecord);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<PriceRecord> updatePriceRecord(@PathVariable Long id, @RequestBody PriceRecord priceRecord) {
        try {
            PriceRecord updatedPriceRecord = priceRecordService.modifyPriceRecord(id, priceRecord);
            return ResponseEntity.ok(updatedPriceRecord);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePriceRecord(@PathVariable Long id) {
        priceRecordService.removePriceRecord(id);
        return ResponseEntity.noContent().build();
    }
}

