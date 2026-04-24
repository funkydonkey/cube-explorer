import { Text } from '@react-three/drei';
import type { Dimension } from '../../models/cube';

interface AxisLabelsProps {
  accountDim: Dimension;
  entityDim: Dimension;
  timeDim: Dimension;
  spacing: number;
  centerOffset: [number, number, number];
}

export function AxisLabels({
  accountDim,
  entityDim,
  timeDim,
  spacing,
  centerOffset,
}: AxisLabelsProps) {
  const labelOffset = 0.8;

  return (
    <group>
      {/* Time axis (X) - bottom front */}
      {timeDim.members.map((member, index) => (
        <Text
          key={`time-${member.id}`}
          position={[
            index * spacing - centerOffset[0],
            -labelOffset - centerOffset[1],
            -labelOffset - centerOffset[2],
          ]}
          fontSize={0.3}
          color={member.color}
          anchorX="center"
          anchorY="middle"
        >
          {member.label}
        </Text>
      ))}

      {/* Account axis (Y) - left front */}
      {accountDim.members.map((member, index) => (
        <Text
          key={`account-${member.id}`}
          position={[
            -labelOffset - centerOffset[0],
            index * spacing - centerOffset[1],
            -labelOffset - centerOffset[2],
          ]}
          fontSize={0.3}
          color={member.color}
          anchorX="center"
          anchorY="middle"
          rotation={[0, Math.PI / 2, 0]}
        >
          {member.label}
        </Text>
      ))}

      {/* Entity axis (Z) - bottom left */}
      {entityDim.members.map((member, index) => (
        <Text
          key={`entity-${member.id}`}
          position={[
            -labelOffset - centerOffset[0],
            -labelOffset - centerOffset[1],
            index * spacing - centerOffset[2],
          ]}
          fontSize={0.3}
          color={member.color}
          anchorX="center"
          anchorY="middle"
          rotation={[0, Math.PI / 2, 0]}
        >
          {member.label}
        </Text>
      ))}

      {/* Dimension name labels */}
      <Text
        position={[
          ((timeDim.members.length - 1) * spacing) / 2 - centerOffset[0],
          -1.5 - centerOffset[1],
          -1.5 - centerOffset[2],
        ]}
        fontSize={0.4}
        color="#334155"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        Time Period →
      </Text>

      <Text
        position={[
          -1.5 - centerOffset[0],
          ((accountDim.members.length - 1) * spacing) / 2 - centerOffset[1],
          -1.5 - centerOffset[2],
        ]}
        fontSize={0.4}
        color="#334155"
        anchorX="center"
        anchorY="middle"
        rotation={[0, Math.PI / 2, 0]}
        fontWeight="bold"
      >
        ↑ Account
      </Text>

      <Text
        position={[
          -1.5 - centerOffset[0],
          -1.5 - centerOffset[1],
          ((entityDim.members.length - 1) * spacing) / 2 - centerOffset[2],
        ]}
        fontSize={0.4}
        color="#334155"
        anchorX="center"
        anchorY="middle"
        rotation={[0, Math.PI / 2, 0]}
        fontWeight="bold"
      >
        ↑ Entity
      </Text>
    </group>
  );
}
