package winterdust.fstt.gestionstations.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "fuels")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Fuel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long fuelId;

    @Column(nullable = false, unique = true)
    private String fuelName;

    @Column(nullable = false)
    private String fuelDescription;

    @ManyToMany(mappedBy = "fuels", fetch = FetchType.LAZY)
    private Set<Location> locations = new HashSet<>();
}

