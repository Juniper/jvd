# JVD Metro as a Service (MaaS) snippet library

## evo/class-of-service/forwarding-classes/fc-8class-model.conf

```
/*
 * Topic: Eight forwarding classes, one per queue
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l elan_ep-lan_evpn_elan/an3_acx7100-48l elan_ep-lan_evpn_elan/ma1-2_acx7024 elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509 elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509 elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509 eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_epl_l2vpn/an3_acx7100-48l eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509 eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_floating_pw/ma1-2_acx7024 eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509 eline_evpl_l2vpn_e2e/an3_acx7100-48l eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 1
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 1
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 1
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 1
 *   eline_epl_evpn_vpws/an3_acx7100-48l 1
 *   eline_epl_evpn_vpws/ma1-1_acx7024 1
 *   eline_epl_l2vpn/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 1
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 1
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 1
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 1
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 1
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 1
 *   eline_evpl_floating_pw/ma1-2_acx7024 1
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 1
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 1
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 1
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 1
 *   total 39
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
class-of-service {
    forwarding-classes {
        class FC-SIGNALING queue-num 7;
        class FC-LLQ queue-num 6;
        class FC-REALTIME queue-num 5;
        class FC-HIGH queue-num 4;
        class FC-CONTROL queue-num 3;
        class FC-MEDIUM queue-num 2;
        class FC-LOW queue-num 1;
        class FC-BEST-EFFORT queue-num 0;
    }
}
```

## evo/class-of-service/interfaces/ifd-scheduler-map.conf

```
/*
 * Topic: Scheduler map on an interface
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l elan_ep-lan_evpn_elan/an3_acx7100-48l elan_ep-lan_evpn_elan/ma1-2_acx7024 elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509 elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509 elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509 eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_epl_l2vpn/an3_acx7100-48l eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509 eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_floating_pw/ma1-2_acx7024 eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509 eline_evpl_l2vpn_e2e/an3_acx7100-48l eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 6
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 6
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 6
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 4
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 6
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 10
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 12
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 6
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 10
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 12
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 6
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 3
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 3
 *   elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c 10
 *   elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 12
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 6
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 3
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 12
 *   eline_epl_evpn_vpws/an3_acx7100-48l 6
 *   eline_epl_evpn_vpws/ma1-1_acx7024 3
 *   eline_epl_l2vpn/an3_acx7100-48l 6
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 6
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 10
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 12
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 6
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 3
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 3
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 6
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 3
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 3
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 10
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 12
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 6
 *   eline_evpl_floating_pw/ma1-2_acx7024 3
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 6
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 10
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 12
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 6
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 3
 *   total 268
 * Pair with:
 *  - evo/class-of-service/scheduler-maps/sm-5g-scheduler.conf
 *
 * Peers with: n/a
 * Variables (example values from eaccess_evpn-vpws_lsw/ma3_acx7100-48l):
 *   $COS_INTF  e.g. ae55
 */
class-of-service {
    interfaces {
        $COS_INTF {
            scheduler-map SM-5G-SCHEDULER;
        }
    }
}
```

## evo/class-of-service/interfaces/ifl-exp-classifier-rewrite.conf

```
/*
 * Topic: Logical-interface EXP classifier and rewrite rule
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l elan_ep-lan_evpn_elan/an3_acx7100-48l elan_ep-lan_evpn_elan/ma1-2_acx7024 elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509 elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509 elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509 eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_epl_l2vpn/an3_acx7100-48l eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509 eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_floating_pw/ma1-2_acx7024 eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509 eline_evpl_l2vpn_e2e/an3_acx7100-48l eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 6
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 6
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 4
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 2
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 4
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 8
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 8
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 4
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 8
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 8
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 4
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 2
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 2
 *   elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c 8
 *   elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 8
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 4
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 2
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 8
 *   eline_epl_evpn_vpws/an3_acx7100-48l 4
 *   eline_epl_evpn_vpws/ma1-1_acx7024 2
 *   eline_epl_l2vpn/an3_acx7100-48l 4
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 4
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 8
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 8
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 4
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 2
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 2
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 4
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 2
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 2
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 8
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 8
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 4
 *   eline_evpl_floating_pw/ma1-2_acx7024 2
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 4
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 8
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 8
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 4
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 2
 *   total 190
 * Pair with:
 *  - evo/cos/classifiers.conf
 *  - evo/cos/rewrite-rules.conf
 *
 * Peers with: n/a
 * Variables (example values from eaccess_evpn-vpws_lsw/ma3_acx7100-48l):
 *   $COS_INTF  e.g. ae55
 *   $UNIT      e.g. 1
 */
class-of-service {
    interfaces {
        $COS_INTF {
            unit $UNIT {
                classifiers {
                    exp CL-MPLS;
                }
                rewrite-rules {
                    exp RR-MPLS;
                }
            }
        }
    }
}
```

## evo/class-of-service/interfaces/ifl-ieee8021p-classifier-rewrite.conf

```
/*
 * Topic: IEEE 802.1p classifier and rewrite rule on a logical unit
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l elan_ep-lan_evpn_elan/an3_acx7100-48l elan_ep-lan_evpn_elan/ma1-2_acx7024 elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509 elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509 elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509 eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_epl_l2vpn/an3_acx7100-48l eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509 eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_floating_pw/ma1-2_acx7024 eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509 eline_evpl_l2vpn_e2e/an3_acx7100-48l eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 3
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 3
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 2
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 2
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 2
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 2
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 2
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 2
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 2
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c 2
 *   elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 1
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 2
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 1
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 1
 *   eline_epl_evpn_vpws/an3_acx7100-48l 2
 *   eline_epl_evpn_vpws/ma1-1_acx7024 1
 *   eline_epl_l2vpn/an3_acx7100-48l 2
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 2
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 2
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 1
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 2
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 1
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 2
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 2
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 2
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 3
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 2
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 3
 *   eline_evpl_floating_pw/ma1-2_acx7024 1
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 2
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 2
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 1
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 2
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 1
 *   total 68
 * Pair with:
 *  - evo/cos/classifiers.conf
 *  - evo/cos/rewrite-rules.conf
 *
 * Peers with: n/a
 * Variables (example values from eaccess_evpn-vpws_lsw/ma3_acx7100-48l):
 *   $COS_INTF  e.g. et-0/0/0
 *   $UNIT      e.g. 2500
 */
class-of-service {
    interfaces {
        $COS_INTF {
            unit $UNIT {
                classifiers {
                    ieee-802.1 CL-8021P;
                }
                rewrite-rules {
                    ieee-802.1 RR-8021P;
                }
            }
        }
    }
}
```

## evo/class-of-service/scheduler-maps/sm-5g-scheduler.conf

```
/*
 * Topic: Scheduler map SM-5G-SCHEDULER binding the eight forwarding classes to their schedulers
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l elan_ep-lan_evpn_elan/an3_acx7100-48l elan_ep-lan_evpn_elan/ma1-2_acx7024 elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509 elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509 elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509 eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_epl_l2vpn/an3_acx7100-48l eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509 eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_floating_pw/ma1-2_acx7024 eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509 eline_evpl_l2vpn_e2e/an3_acx7100-48l eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 1
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 1
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 1
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 1
 *   eline_epl_evpn_vpws/an3_acx7100-48l 1
 *   eline_epl_evpn_vpws/ma1-1_acx7024 1
 *   eline_epl_l2vpn/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 1
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 1
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 1
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 1
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 1
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 1
 *   eline_evpl_floating_pw/ma1-2_acx7024 1
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 1
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 1
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 1
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 1
 *   total 39
 * Pair with:
 *  - evo/class-of-service/forwarding-classes/fc-8class-model.conf
 *  - evo/class-of-service/schedulers/schedulers-8class-evo.conf
 *
 * Peers with: n/a
 * Variables: none
 */
class-of-service {
    scheduler-maps {
        SM-5G-SCHEDULER {
            forwarding-class FC-SIGNALING scheduler SC-SIGNALING;
            forwarding-class FC-LLQ scheduler SC-LLQ;
            forwarding-class FC-REALTIME scheduler SC-REALTIME;
            forwarding-class FC-HIGH scheduler SC-HIGH;
            forwarding-class FC-CONTROL scheduler SC-CONTROL;
            forwarding-class FC-MEDIUM scheduler SC-MEDIUM;
            forwarding-class FC-LOW scheduler SC-LOW;
            forwarding-class FC-BEST-EFFORT scheduler SC-BEST-EFFORT;
        }
    }
}
```

## evo/class-of-service/schedulers/schedulers-8class-evo.conf

```
/*
 * Topic: Eight schedulers (SC-SIGNALING to SC-BEST-EFFORT) with transmit rates, buffer sizes and priorities, 4 shaping rates — ACX7000 (Junos OS Evolved) variant
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l elan_ep-lan_evpn_elan/an3_acx7100-48l elan_ep-lan_evpn_elan/ma1-2_acx7024 elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509 elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509 elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509 eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_epl_l2vpn/an3_acx7100-48l eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509 eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_floating_pw/ma1-2_acx7024 eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509 eline_evpl_l2vpn_e2e/an3_acx7100-48l eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 1
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 1
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 1
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 1
 *   eline_epl_evpn_vpws/an3_acx7100-48l 1
 *   eline_epl_evpn_vpws/ma1-1_acx7024 1
 *   eline_epl_l2vpn/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 1
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 1
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 1
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 1
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 1
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 1
 *   eline_evpl_floating_pw/ma1-2_acx7024 1
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 1
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 1
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 1
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 1
 *   total 39
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
class-of-service {
    schedulers {
        SC-SIGNALING {
            shaping-rate percent 5;
            buffer-size percent 5;
            priority strict-high;
        }
        SC-LLQ {
            shaping-rate percent 40;
            buffer-size percent 10;
            priority low-latency;
        }
        SC-REALTIME {
            shaping-rate percent 30;
            buffer-size percent 20;
            priority medium-high;
        }
        SC-HIGH {
            transmit-rate percent 40;
            buffer-size percent 30;
            priority low;
        }
        SC-CONTROL {
            shaping-rate percent 5;
            buffer-size percent 5;
            priority high;
        }
        SC-MEDIUM {
            transmit-rate percent 30;
            buffer-size percent 20;
            priority low;
        }
        SC-LOW {
            transmit-rate percent 20;
            buffer-size percent 10;
            priority low;
        }
        SC-BEST-EFFORT {
            transmit-rate {
                remainder;
            }
            buffer-size {
                remainder;
            }
            priority low;
        }
    }
}
```

## evo/cos/classifiers.conf

```
/*
 * Topic: Eight-class DSCP, DSCP IPv6 and EXP classifiers (each importing the default classifier) and an IEEE 802.1p classifier
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l elan_ep-lan_evpn_elan/an3_acx7100-48l elan_ep-lan_evpn_elan/ma1-2_acx7024 elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509 elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509 elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509 eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_epl_l2vpn/an3_acx7100-48l eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509 eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_floating_pw/ma1-2_acx7024 eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509 eline_evpl_l2vpn_e2e/an3_acx7100-48l eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 1
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 1
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 1
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 1
 *   eline_epl_evpn_vpws/an3_acx7100-48l 1
 *   eline_epl_evpn_vpws/ma1-1_acx7024 1
 *   eline_epl_l2vpn/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 1
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 1
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 1
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 1
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 1
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 1
 *   eline_evpl_floating_pw/ma1-2_acx7024 1
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 1
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 1
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 1
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 1
 *   total 39
 * Pair with:
 *  - evo/class-of-service/forwarding-classes/fc-8class-model.conf
 *
 * Peers with: n/a
 * Variables: none
 */
class-of-service {
    classifiers {
        dscp CL-DSCP {
            import default;
            forwarding-class FC-SIGNALING {
                loss-priority low code-points cs6;
                loss-priority high code-points cs5;
            }
            forwarding-class FC-LLQ {
                loss-priority low code-points [ cs4 af41 ];
                loss-priority medium-high code-points af42;
                loss-priority high code-points af43;
            }
            forwarding-class FC-REALTIME {
                loss-priority low code-points ef;
            }
            forwarding-class FC-HIGH {
                loss-priority low code-points [ cs3 af31 ];
                loss-priority medium-high code-points af32;
                loss-priority high code-points af33;
            }
            forwarding-class FC-CONTROL {
                loss-priority low code-points cs7;
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-points [ cs2 af21 ];
                loss-priority medium-high code-points af22;
                loss-priority high code-points af23;
            }
            forwarding-class FC-LOW {
                loss-priority low code-points [ cs1 af11 ];
                loss-priority medium-high code-points af12;
                loss-priority high code-points af13;
            }
            forwarding-class FC-BEST-EFFORT {
                loss-priority high code-points be;
            }
        }
        dscp-ipv6 CL-DSCP-IPV6 {
            import default;
            forwarding-class FC-SIGNALING {
                loss-priority low code-points cs6;
                loss-priority high code-points cs5;
            }
            forwarding-class FC-LLQ {
                loss-priority low code-points [ cs4 af41 ];
                loss-priority medium-high code-points af42;
                loss-priority high code-points af43;
            }
            forwarding-class FC-REALTIME {
                loss-priority low code-points ef;
            }
            forwarding-class FC-HIGH {
                loss-priority low code-points [ cs3 af31 ];
                loss-priority medium-high code-points af32;
                loss-priority high code-points af33;
            }
            forwarding-class FC-CONTROL {
                loss-priority low code-points cs7;
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-points [ cs2 af21 ];
                loss-priority medium-high code-points af22;
                loss-priority high code-points af23;
            }
            forwarding-class FC-LOW {
                loss-priority low code-points [ cs1 af11 ];
                loss-priority medium-high code-points af12;
                loss-priority high code-points af13;
            }
            forwarding-class FC-BEST-EFFORT {
                loss-priority high code-points be;
            }
        }
        exp CL-MPLS {
            import default;
            forwarding-class FC-SIGNALING {
                loss-priority low code-points 110;
            }
            forwarding-class FC-LLQ {
                loss-priority low code-points 100;
            }
            forwarding-class FC-REALTIME {
                loss-priority low code-points 101;
            }
            forwarding-class FC-HIGH {
                loss-priority low code-points 011;
            }
            forwarding-class FC-CONTROL {
                loss-priority low code-points 111;
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-points 010;
            }
            forwarding-class FC-LOW {
                loss-priority low code-points 001;
            }
            forwarding-class FC-BEST-EFFORT {
                loss-priority low code-points 000;
            }
        }
        ieee-802.1 CL-8021P {
            forwarding-class FC-HIGH {
                loss-priority low code-points [ 101 100 ];
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-points [ 011 010 ];
            }
            forwarding-class FC-LOW {
                loss-priority low code-points [ 001 000 ];
            }
        }
    }
}
```

## evo/cos/rewrite-rules.conf

```
/*
 * Topic: Eight-class DSCP, DSCP IPv6, EXP and IEEE 802.1p rewrite rules
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l elan_ep-lan_evpn_elan/an3_acx7100-48l elan_ep-lan_evpn_elan/ma1-2_acx7024 elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509 elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509 elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509 eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_epl_l2vpn/an3_acx7100-48l eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509 eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_floating_pw/ma1-2_acx7024 eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509 eline_evpl_l2vpn_e2e/an3_acx7100-48l eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 1
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 1
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 1
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 1
 *   eline_epl_evpn_vpws/an3_acx7100-48l 1
 *   eline_epl_evpn_vpws/ma1-1_acx7024 1
 *   eline_epl_l2vpn/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 1
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 1
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 1
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 1
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 1
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 1
 *   eline_evpl_floating_pw/ma1-2_acx7024 1
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 1
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 1
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 1
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 1
 *   total 39
 * Pair with:
 *  - evo/class-of-service/forwarding-classes/fc-8class-model.conf
 *
 * Peers with: n/a
 * Variables: none
 */
class-of-service {
    rewrite-rules {
        dscp RR-DSCP {
            forwarding-class FC-SIGNALING {
                loss-priority low code-point cs6;
                loss-priority high code-point cs5;
            }
            forwarding-class FC-LLQ {
                loss-priority low code-point af41;
                loss-priority medium-high code-point af42;
                loss-priority high code-point af43;
            }
            forwarding-class FC-REALTIME {
                loss-priority low code-point ef;
                loss-priority high code-point ef;
            }
            forwarding-class FC-HIGH {
                loss-priority low code-point af31;
                loss-priority medium-high code-point af32;
                loss-priority high code-point af33;
            }
            forwarding-class FC-CONTROL {
                loss-priority low code-point cs7;
                loss-priority high code-point cs7;
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-point af21;
                loss-priority medium-high code-point af22;
                loss-priority high code-point af23;
            }
            forwarding-class FC-LOW {
                loss-priority low code-point af11;
                loss-priority medium-high code-point af12;
                loss-priority high code-point af13;
            }
            forwarding-class FC-BEST-EFFORT {
                loss-priority low code-point be;
                loss-priority high code-point be;
            }
        }
        dscp-ipv6 RR-DSCP-IPV6 {
            forwarding-class FC-SIGNALING {
                loss-priority low code-point cs6;
                loss-priority high code-point cs5;
            }
            forwarding-class FC-LLQ {
                loss-priority low code-point af41;
                loss-priority medium-high code-point af42;
                loss-priority high code-point af43;
            }
            forwarding-class FC-REALTIME {
                loss-priority low code-point ef;
                loss-priority high code-point ef;
            }
            forwarding-class FC-HIGH {
                loss-priority low code-point af31;
                loss-priority medium-high code-point af32;
                loss-priority high code-point af33;
            }
            forwarding-class FC-CONTROL {
                loss-priority low code-point cs7;
                loss-priority high code-point cs7;
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-point af21;
                loss-priority medium-high code-point af22;
                loss-priority high code-point af23;
            }
            forwarding-class FC-LOW {
                loss-priority low code-point af11;
                loss-priority medium-high code-point af12;
                loss-priority high code-point af13;
            }
            forwarding-class FC-BEST-EFFORT {
                loss-priority low code-point be;
                loss-priority high code-point be;
            }
        }
        exp RR-MPLS {
            forwarding-class FC-SIGNALING {
                loss-priority low code-point 110;
                loss-priority high code-point 110;
            }
            forwarding-class FC-LLQ {
                loss-priority low code-point 100;
                loss-priority medium-high code-point 100;
                loss-priority high code-point 100;
            }
            forwarding-class FC-REALTIME {
                loss-priority low code-point 101;
                loss-priority high code-point 101;
            }
            forwarding-class FC-HIGH {
                loss-priority low code-point 011;
                loss-priority medium-high code-point 011;
                loss-priority high code-point 011;
            }
            forwarding-class FC-CONTROL {
                loss-priority low code-point 111;
                loss-priority high code-point 111;
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-point 010;
                loss-priority medium-high code-point 010;
                loss-priority high code-point 010;
            }
            forwarding-class FC-LOW {
                loss-priority low code-point 001;
                loss-priority medium-high code-point 001;
                loss-priority high code-point 001;
            }
            forwarding-class FC-BEST-EFFORT {
                loss-priority low code-point 000;
                loss-priority high code-point 000;
            }
        }
        ieee-802.1 RR-8021P {
            forwarding-class FC-HIGH {
                loss-priority low code-point 100;
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-point 010;
            }
            forwarding-class FC-LOW {
                loss-priority low code-point 000;
            }
        }
    }
}
```

## evo/firewall/filter-ccc-f-eline-evpn-vpws-pcp-discard-color-blind-default-high.conf

```
/*
 * Topic: CCC filter f_eline-evpn-vpws: PCP discard, per-PCP three-color policing (color-blind), default to the high policer
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024
 * Count:
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 1
 *   total 1
 * Pair with:
 *  - evo/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf
 *  - evo/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf
 *  - evo/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ccc {
        filter f_eline-evpn-vpws {
            interface-specific;
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    count discard_pcp6_7;
                    discard;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count high_class;
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count class_medium;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count class_low;
                }
            }
            term default {
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count default;
                }
            }
        }
    }
}
```

## evo/firewall/filter-ccc-f-eline-evpn-vpws-pcp-discard-color-blind-default-low.conf

```
/*
 * Topic: CCC filter f_eline-evpn-vpws: PCP discard, per-PCP three-color policing (color-blind), default to the low policer
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024
 * Count:
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 1
 *   total 2
 * Pair with:
 *  - evo/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf
 *  - evo/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf
 *  - evo/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ccc {
        filter f_eline-evpn-vpws {
            interface-specific;
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    count discard_pcp6_7;
                    discard;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count high_class;
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count class_medium;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count class_low;
                }
            }
            term default {
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count default;
                }
            }
        }
    }
}
```

## evo/firewall/filter-ccc-f-port-based-fam-ccc-l2cp-pcp-discard-color-blind-default-low.conf

```
/*
 * Topic: CCC filter f_port_based_fam_ccc: L2CP discard, PCP discard, per-PCP three-color policing (color-blind), default to the low policer
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_epl_l2vpn/an3_acx7100-48l
 * Count:
 *   eline_epl_evpn_vpws/an3_acx7100-48l 1
 *   eline_epl_evpn_vpws/ma1-1_acx7024 1
 *   eline_epl_l2vpn/an3_acx7100-48l 1
 *   total 3
 * Pair with:
 *  - evo/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf
 *  - evo/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf
 *  - evo/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ccc {
        filter f_port_based_fam_ccc {
            interface-specific;
            term discard-l2cp {
                from {
                    destination-mac-address {
                        01:80:c2:00:00:07/48;
                        01:80:c2:00:00:0e/48;
                        01:80:c2:00:00:20/48;
                        01:80:c2:00:00:21/48;
                        01:80:c2:00:00:22/48;
                        01:80:c2:00:00:23/48;
                        01:80:c2:00:00:2a/48;
                        01:80:c2:00:00:2d/48;
                        01:80:c2:00:00:2e/48;
                        01:80:c2:00:00:2f/48;
                        01:80:c2:00:00:2b/48;
                        01:80:c2:00:00:24/48;
                        01:80:c2:00:00:25/48;
                        01:80:c2:00:00:26/48;
                        01:80:c2:00:00:27/48;
                        01:80:c2:00:00:28/48;
                        01:80:c2:00:00:29/48;
                        01:80:c2:00:00:2c/48;
                    }
                }
                then {
                    count l2cp_discard;
                    discard;
                }
            }
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    count discard_pcp6_7;
                    discard;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count high_class;
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count class_medium;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count class_low;
                }
            }
            term default {
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count default;
                }
            }
        }
    }
}
```

## evo/firewall/filter-ccc-f-vlan-based-fam-bridge-pcp-discard-color-blind-default-low.conf

```
/*
 * Topic: CCC filter f_vlan_based_fam_bridge: PCP discard, per-PCP three-color policing (color-blind), default to the low policer
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l
 * Count:
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 1
 *   total 1
 * Pair with:
 *  - evo/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf
 *  - evo/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf
 *  - evo/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ccc {
        filter f_vlan_based_fam_bridge {
            interface-specific;
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    count discard_pcp6_7;
                    discard;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count high_class;
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count class_medium;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count class_low;
                }
            }
            term default {
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count default;
                }
            }
        }
    }
}
```

## evo/firewall/filter-ccc-f-vlan-based-fam-ccc-pcp-discard-color-blind-default-high.conf

```
/*
 * Topic: CCC filter f_vlan-based_fam_ccc: PCP discard, per-PCP three-color policing (color-blind), default to the high policer
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509 eline_evpl_floating_pw/ma1-2_acx7024 eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 1
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 1
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 1
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 1
 *   eline_evpl_floating_pw/ma1-2_acx7024 1
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 1
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 1
 *   total 10
 * Pair with:
 *  - evo/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf
 *  - evo/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf
 *  - evo/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ccc {
        filter f_vlan-based_fam_ccc {
            interface-specific;
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    count discard_pcp6_7;
                    discard;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count high_class;
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count class_medium;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count class_low;
                }
            }
            term default {
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count default;
                }
            }
        }
    }
}
```

## evo/firewall/filter-ccc-f-vlan-based-fam-ccc-pcp-discard-color-blind-default-low.conf

```
/*
 * Topic: CCC filter f_vlan-based_fam_ccc: PCP discard, per-PCP three-color policing (color-blind), default to the low policer
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2vpn_e2e/an3_acx7100-48l
 * Count:
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 1
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 1
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 1
 *   total 5
 * Pair with:
 *  - evo/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf
 *  - evo/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf
 *  - evo/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ccc {
        filter f_vlan-based_fam_ccc {
            interface-specific;
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    count discard_pcp6_7;
                    discard;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count high_class;
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count class_medium;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count class_low;
                }
            }
            term default {
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count default;
                }
            }
        }
    }
}
```

## evo/firewall/filter-eswitch-f-elan-evpn-color-blind-default-high.conf

```
/*
 * Topic: Ethernet-switching filter f_elan-evpn: per-PCP three-color policing (color-blind), default to the high policer
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 1
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   total 3
 * Pair with:
 *  - evo/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf
 *  - evo/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf
 *  - evo/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ethernet-switching {
        filter f_elan-evpn {
            interface-specific;
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    count high_class;
                    three-color-policer {
                        two-rate high_policer;
                    }
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    count class_medium;
                    three-color-policer {
                        two-rate medium_policer;
                    }
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    count class_low;
                    three-color-policer {
                        two-rate low_policer;
                    }
                }
            }
            term default {
                then {
                    count default;
                    three-color-policer {
                        two-rate high_policer;
                    }
                }
            }
        }
    }
}
```

## evo/firewall/filter-eswitch-f-elan-evpn-pcp-discard-color-blind-default-high.conf

```
/*
 * Topic: Ethernet-switching filter f_elan-evpn: PCP discard, per-PCP three-color policing (color-blind), default to the high policer
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509 elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509 elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 elan_evp-lan_vpls_e2e_ms/meg2_acx7509 eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024
 * Count:
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 1
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 1
 *   total 11
 * Pair with:
 *  - evo/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf
 *  - evo/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf
 *  - evo/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ethernet-switching {
        filter f_elan-evpn {
            interface-specific;
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    discard;
                    count discard_pcp6_7;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    count high_class;
                    three-color-policer {
                        two-rate high_policer;
                    }
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    count class_medium;
                    three-color-policer {
                        two-rate medium_policer;
                    }
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    count class_low;
                    three-color-policer {
                        two-rate low_policer;
                    }
                }
            }
            term default {
                then {
                    count default;
                    three-color-policer {
                        two-rate high_policer;
                    }
                }
            }
        }
    }
}
```

## evo/firewall/filter-eswitch-f-epl-bridge-l2cp-pcp-discard-color-blind-default-low.conf

```
/*
 * Topic: Ethernet-switching filter f_epl_bridge: L2CP discard, PCP discard, per-PCP three-color policing (color-blind), default to the low policer
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_ep-lan_evpn_elan/an3_acx7100-48l elan_ep-lan_evpn_elan/ma1-2_acx7024
 * Count:
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 1
 *   total 2
 * Pair with:
 *  - evo/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf
 *  - evo/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf
 *  - evo/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ethernet-switching {
        filter f_epl_bridge {
            interface-specific;
            term discard-l2cp {
                from {
                    destination-mac-address {
                        01:80:c2:00:00:07/48;
                        01:80:c2:00:00:0e/48;
                        01:80:c2:00:00:20/48;
                        01:80:c2:00:00:21/48;
                        01:80:c2:00:00:22/48;
                        01:80:c2:00:00:23/48;
                        01:80:c2:00:00:2a/48;
                        01:80:c2:00:00:2d/48;
                        01:80:c2:00:00:2e/48;
                        01:80:c2:00:00:2f/48;
                        01:80:c2:00:00:2b/48;
                        01:80:c2:00:00:24/48;
                        01:80:c2:00:00:25/48;
                        01:80:c2:00:00:26/48;
                        01:80:c2:00:00:27/48;
                        01:80:c2:00:00:28/48;
                        01:80:c2:00:00:29/48;
                        01:80:c2:00:00:2c/48;
                    }
                }
                then {
                    discard;
                    count l2cp_discard;
                }
            }
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    discard;
                    count discard_pcp6_7;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    count high_class;
                    three-color-policer {
                        two-rate high_policer;
                    }
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    count class_medium;
                    three-color-policer {
                        two-rate medium_policer;
                    }
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    count class_low;
                    three-color-policer {
                        two-rate low_policer;
                    }
                }
            }
            term default {
                then {
                    count default;
                    three-color-policer {
                        two-rate low_policer;
                    }
                }
            }
        }
    }
}
```

## evo/firewall/filter-eswitch-f-vlan-based-fam-bridge-color-blind-default-high.conf

```
/*
 * Topic: Ethernet-switching filter f_vlan_based_fam_bridge: per-PCP three-color policing (color-blind), default to the high policer
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024
 * Count:
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 1
 *   total 1
 * Pair with:
 *  - evo/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf
 *  - evo/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf
 *  - evo/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ethernet-switching {
        filter f_vlan_based_fam_bridge {
            interface-specific;
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    count high_class;
                    three-color-policer {
                        two-rate high_policer;
                    }
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    count class_medium;
                    three-color-policer {
                        two-rate medium_policer;
                    }
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    count class_low;
                    three-color-policer {
                        two-rate low_policer;
                    }
                }
            }
            term default {
                then {
                    count default;
                    three-color-policer {
                        two-rate high_policer;
                    }
                }
            }
        }
    }
}
```

## evo/firewall/filter-eswitch-f-vlan-based-fam-bridge-pcp-discard-color-blind-default-high.conf

```
/*
 * Topic: Ethernet-switching filter f_vlan_based_fam_bridge: PCP discard, per-PCP three-color policing (color-blind), default to the high policer
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 1
 *   total 1
 * Pair with:
 *  - evo/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf
 *  - evo/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf
 *  - evo/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ethernet-switching {
        filter f_vlan_based_fam_bridge {
            interface-specific;
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    discard;
                    count discard_pcp6_7;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    count high_class;
                    three-color-policer {
                        two-rate high_policer;
                    }
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    count class_medium;
                    three-color-policer {
                        two-rate medium_policer;
                    }
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    count class_low;
                    three-color-policer {
                        two-rate low_policer;
                    }
                }
            }
            term default {
                then {
                    count default;
                    three-color-policer {
                        two-rate high_policer;
                    }
                }
            }
        }
    }
}
```

## evo/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf

```
/*
 * Topic: Two-rate three-color policer high_policer (color-blind, CIR 3500000000, CBS 35k, PIR 3500000000, PBS 35125); discards high loss priority
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l elan_ep-lan_evpn_elan/an3_acx7100-48l elan_ep-lan_evpn_elan/ma1-2_acx7024 elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509 elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509 elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509 eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_epl_l2vpn/an3_acx7100-48l eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509 eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_floating_pw/ma1-2_acx7024 eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509 eline_evpl_l2vpn_e2e/an3_acx7100-48l eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 1
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 1
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 1
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 1
 *   eline_epl_evpn_vpws/an3_acx7100-48l 1
 *   eline_epl_evpn_vpws/ma1-1_acx7024 1
 *   eline_epl_l2vpn/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 1
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 1
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 1
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 1
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 1
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 1
 *   eline_evpl_floating_pw/ma1-2_acx7024 1
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 1
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 1
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 1
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 1
 *   total 39
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
firewall {
    three-color-policer high_policer {
        action {
            loss-priority high then discard;
        }
        two-rate {
            color-blind;
            committed-information-rate 3500000000;
            committed-burst-size 35k;
            peak-information-rate 3500000000;
            peak-burst-size 35125;
        }
    }
}
```

## evo/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf

```
/*
 * Topic: Two-rate three-color policer low_policer (color-blind, CIR 22k, CBS 125, PIR 3500000000, PBS 35k); discards high loss priority
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l elan_ep-lan_evpn_elan/an3_acx7100-48l elan_ep-lan_evpn_elan/ma1-2_acx7024 elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509 elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509 elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509 eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_epl_l2vpn/an3_acx7100-48l eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509 eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_floating_pw/ma1-2_acx7024 eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509 eline_evpl_l2vpn_e2e/an3_acx7100-48l eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 1
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 1
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 1
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 1
 *   eline_epl_evpn_vpws/an3_acx7100-48l 1
 *   eline_epl_evpn_vpws/ma1-1_acx7024 1
 *   eline_epl_l2vpn/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 1
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 1
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 1
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 1
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 1
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 1
 *   eline_evpl_floating_pw/ma1-2_acx7024 1
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 1
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 1
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 1
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 1
 *   total 39
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
firewall {
    three-color-policer low_policer {
        action {
            loss-priority high then discard;
        }
        two-rate {
            color-blind;
            committed-information-rate 22k;
            committed-burst-size 125;
            peak-information-rate 3500000000;
            peak-burst-size 35k;
        }
    }
}
```

## evo/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf

```
/*
 * Topic: Two-rate three-color policer medium_policer (color-blind, CIR 3500000000, CBS 35k, PIR 7g, PBS 70k); discards high loss priority
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l elan_ep-lan_evpn_elan/an3_acx7100-48l elan_ep-lan_evpn_elan/ma1-2_acx7024 elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509 elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509 elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509 eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_epl_l2vpn/an3_acx7100-48l eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509 eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_floating_pw/ma1-2_acx7024 eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509 eline_evpl_l2vpn_e2e/an3_acx7100-48l eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 1
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 1
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 1
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 1
 *   eline_epl_evpn_vpws/an3_acx7100-48l 1
 *   eline_epl_evpn_vpws/ma1-1_acx7024 1
 *   eline_epl_l2vpn/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 1
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 1
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 1
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 1
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 1
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 1
 *   eline_evpl_floating_pw/ma1-2_acx7024 1
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 1
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 1
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 1
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 1
 *   total 39
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
firewall {
    three-color-policer medium_policer {
        action {
            loss-priority high then discard;
        }
        two-rate {
            color-blind;
            committed-information-rate 3500000000;
            committed-burst-size 35k;
            peak-information-rate 7g;
            peak-burst-size 70k;
        }
    }
}
```

## evo/interfaces/ifd-ethernet-bridge-mtu-9192.conf

```
/*
 * Topic: Physical interface with Ethernet bridge encapsulation and MTU 9192
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_ep-lan_evpn_elan/ma1-2_acx7024
 * Count:
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_ep-lan_evpn_elan/ma1-2_acx7024):
 *   $IFD  e.g. et-0/0/13
 */
interfaces {
    $IFD {
        mtu 9192;
        encapsulation ethernet-bridge;
    }
}
```

## evo/interfaces/ifd-ethernet-bridge.conf

```
/*
 * Topic: Physical interface with Ethernet bridge encapsulation
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_ep-lan_evpn_elan/an3_acx7100-48l elan_ep-lan_evpn_elan/ma1-2_acx7024
 * Count:
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_ep-lan_evpn_elan/an3_acx7100-48l):
 *   $IFD  e.g. et-0/0/13
 */
interfaces {
    $IFD {
        encapsulation ethernet-bridge;
    }
}
```

## evo/interfaces/ifd-ethernet-ccc.conf

```
/*
 * Topic: Physical interface with Ethernet CCC encapsulation
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_epl_l2vpn/an3_acx7100-48l
 * Count:
 *   eline_epl_evpn_vpws/an3_acx7100-48l 1
 *   eline_epl_evpn_vpws/ma1-1_acx7024 1
 *   eline_epl_l2vpn/an3_acx7100-48l 1
 *   total 3
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eline_epl_evpn_vpws/an3_acx7100-48l):
 *   $IFD  e.g. et-0/0/13
 */
interfaces {
    $IFD {
        encapsulation ethernet-ccc;
    }
}
```

## evo/interfaces/ifd-flexible-ethernet.conf

```
/*
 * Topic: Flexible VLAN tagging with flexible Ethernet services
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_floating_pw/ma1-2_acx7024 eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509 eline_evpl_l2vpn_e2e/an3_acx7100-48l
 * Count:
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 1
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 1
 *   eline_evpl_floating_pw/ma1-2_acx7024 1
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 1
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 1
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 1
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 1
 *   total 10
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l):
 *   $IFD  e.g. et-0/0/13
 */
interfaces {
    $IFD {
        flexible-vlan-tagging;
        encapsulation flexible-ethernet-services;
    }
}
```

## evo/interfaces/ifd-flexible-vlan-tagging-flexible-ethernet-services-mtu-9102-ether-options-tpid-8100-88a8.conf

```
/*
 * Topic: Physical interface with flexible VLAN tagging, flexible Ethernet services encapsulation, MTU 9102 and switch-profile TPIDs 0x8100 and 0x88a8 (ether-options)
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 1
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eaccess_evpn-vpws_lsw/ma3_acx7100-48l):
 *   $IFD  e.g. et-0/0/0
 */
interfaces {
    $IFD {
        flexible-vlan-tagging;
        mtu 9102;
        encapsulation flexible-ethernet-services;
        ether-options {
            ethernet-switch-profile {
                tag-protocol-id [ 0x8100 0x88a8 ];
            }
        }
    }
}
```

## evo/interfaces/ifd-flexible-vlan-tagging-flexible-ethernet-services-mtu-9102.conf

```
/*
 * Topic: Physical interface with flexible VLAN tagging, flexible Ethernet services encapsulation and MTU 9102
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c
 * Count:
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c):
 *   $IFD  e.g. et-0/0/28:2
 */
interfaces {
    $IFD {
        flexible-vlan-tagging;
        mtu 9102;
        encapsulation flexible-ethernet-services;
    }
}
```

## evo/interfaces/ifd-mtu-9102-ether-options-tpid-8100-88a8.conf

```
/*
 * Topic: Physical interface with MTU 9102 and switch-profile TPIDs 0x8100 and 0x88a8 (ether-options)
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 1
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eaccess_evpn-vpws_lsw/ma3_acx7100-48l):
 *   $IFD  e.g. et-0/0/51
 */
interfaces {
    $IFD {
        mtu 9102;
        ether-options {
            ethernet-switch-profile {
                tag-protocol-id [ 0x8100 0x88a8 ];
            }
        }
    }
}
```

## evo/interfaces/ifd-vlan-tagging-flexible-ethernet-services.conf

```
/*
 * Topic: Physical interface with VLAN tagging and flexible Ethernet services encapsulation
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024):
 *   $IFD  e.g. et-0/0/12
 */
interfaces {
    $IFD {
        vlan-tagging;
        encapsulation flexible-ethernet-services;
    }
}
```

## evo/interfaces/ifl-irb-inet-mac.conf

```
/*
 * Topic: IRB unit with an IPv4 address and a static MAC address
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l):
 *   $IRB_UNIT  e.g. 4075
 *   $IRB_ADDR  e.g. 203.0.113.1/27
 *   $IRB_MAC   e.g. 00:01:33:44:11:12
 */
interfaces {
    irb {
        unit $IRB_UNIT {
            family inet {
                address $IRB_ADDR;
            }
            mac $IRB_MAC;
        }
    }
}
```

## evo/interfaces/ifl-irb-virtual-gateway.conf

```
/*
 * Topic: IRB unit acting as an anycast default gateway with a virtual-gateway address
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c):
 *   $UNIT      e.g. 4075
 *   $IRB_ADDR  e.g. 198.51.100.2/27
 *   $VGA       e.g. 198.51.100.1
 *   $VG_MAC    e.g. 00:01:33:44:11:11
 */
interfaces {
    irb {
        unit $UNIT {
            virtual-gateway-accept-data;
            family inet {
                address $IRB_ADDR {
                    virtual-gateway-address $VGA;
                }
            }
            virtual-gateway-v4-mac $VG_MAC;
        }
    }
}
```

## evo/interfaces/ifl-unit-0-family-ccc-filter.conf

```
/*
 * Topic: Unit 0 with family ccc and an input filter
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_epl_l2vpn/an3_acx7100-48l
 * Count:
 *   eline_epl_evpn_vpws/an3_acx7100-48l 1
 *   eline_epl_evpn_vpws/ma1-1_acx7024 1
 *   eline_epl_l2vpn/an3_acx7100-48l 1
 *   total 3
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eline_epl_evpn_vpws/an3_acx7100-48l):
 *   $IFD           e.g. et-0/0/13
 *   $INPUT_FILTER  e.g. f_port_based_fam_ccc
 */
interfaces {
    $IFD {
        unit 0 {
            family ccc {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-ethernet-ccc`
- `filter` (`$INPUT_FILTER`): required, for each reference; `firewall/filter-ccc-f-port-based-fam-ccc-l2cp-pcp-discard-color-blind-default-low`

Not included (not defined in the validated source):
- `filter` `f_eline-evpn-vpws` on eline_epl_l2vpn/an3_acx7100-48l
Report: https://github.com/Juniper/jvd/issues/new?template=jvd-content.yml&title=Missing%20source%3A%20metro_as_a_service%2Fevo%2Finterfaces%2Fifl-unit-0-family-ccc-filter

## evo/interfaces/ifl-unit-0-family-eswitch-filter-description.conf

```
/*
 * Topic: Unit 0 with family ethernet-switching, an input filter and a description
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_ep-lan_evpn_elan/an3_acx7100-48l
 * Count:
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_ep-lan_evpn_elan/an3_acx7100-48l):
 *   $IFD           e.g. et-0/0/13
 *   $DESCRIPTION   e.g. "to UNI-A1 "
 *   $INPUT_FILTER  e.g. f_epl_bridge
 */
interfaces {
    $IFD {
        unit 0 {
            description $DESCRIPTION;
            family ethernet-switching {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-ethernet-bridge`
- `filter` (`$INPUT_FILTER`): required, for each reference; `firewall/filter-eswitch-f-epl-bridge-l2cp-pcp-discard-color-blind-default-low`

## evo/interfaces/ifl-unit-0-family-eswitch-filter.conf

```
/*
 * Topic: Unit 0 with family ethernet-switching and an input filter
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_ep-lan_evpn_elan/ma1-2_acx7024
 * Count:
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 2
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_ep-lan_evpn_elan/ma1-2_acx7024):
 *   $IFD           e.g. et-0/0/13
 *   $INPUT_FILTER  e.g. f_epl_bridge
 */
interfaces {
    $IFD {
        unit 0 {
            family ethernet-switching {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; one of `interfaces/ifd-ethernet-bridge-mtu-9192`, `interfaces/ifd-ethernet-bridge`
- `filter` (`$INPUT_FILTER`): required, for each reference; `firewall/filter-eswitch-f-epl-bridge-l2cp-pcp-discard-color-blind-default-low`

## evo/interfaces/ifl-unit-input-vlan-map-vlan-id.conf

```
/*
 * Topic: Unit with an input VLAN map VLAN ID
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024
 * Count:
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024):
 *   $IFD        e.g. ae12
 *   $UNIT       e.g. 200
 *   $INPUT_VID  e.g. 4009
 */
interfaces {
    $IFD {
        unit $UNIT {
            input-vlan-map vlan-id $INPUT_VID;
        }
    }
}
```

## evo/interfaces/ifl-vlan-bridge-vlan-eswitch-filter.conf

```
/*
 * Topic: VLAN bridge unit with one VLAN ID, family ethernet-switching and an input filter
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l):
 *   $IFD           e.g. et-0/0/13
 *   $UNIT          e.g. 4075
 *   $VLAN          e.g. 4075
 *   $INPUT_FILTER  e.g. f_elan-evpn
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-bridge;
            vlan-id $VLAN;
            family ethernet-switching {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; one of `interfaces/ifd-flexible-ethernet`, `interfaces/ifd-vlan-tagging-flexible-ethernet-services`
- `filter` (`$INPUT_FILTER`): required, for each reference; one of `firewall/filter-eswitch-f-elan-evpn-color-blind-default-high`, `firewall/filter-eswitch-f-vlan-based-fam-bridge-pcp-discard-color-blind-default-high`

## evo/interfaces/ifl-vlan-bridge-vlan-list-eswitch-filter.conf

```
/*
 * Topic: VLAN bridge unit with a VLAN ID list, family ethernet-switching and an input filter
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l
 * Count:
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l):
 *   $IFD           e.g. et-0/0/13
 *   $UNIT          e.g. 4013
 *   $VLAN_LIST     e.g. 4013-4014
 *   $INPUT_FILTER  e.g. f_elan-evpn
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-bridge;
            vlan-id-list $VLAN_LIST;
            family ethernet-switching {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-flexible-ethernet`
- `filter` (`$INPUT_FILTER`): required, for each reference; `firewall/filter-eswitch-f-elan-evpn-pcp-discard-color-blind-default-high`

## evo/interfaces/ifl-vlan-bridge-vlan-push-eswitch-filter.conf

```
/*
 * Topic: VLAN bridge unit with one VLAN ID, input VLAN map push and output VLAN map pop, family ethernet-switching and an input filter
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509
 * Count:
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 1
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 1
 *   total 3
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l):
 *   $IFD           e.g. et-0/0/13
 *   $UNIT          e.g. 4012
 *   $VLAN          e.g. 4012
 *   $INPUT_VID     e.g. 3712
 *   $INPUT_FILTER  e.g. f_elan-evpn
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-bridge;
            vlan-id $VLAN;
            input-vlan-map {
                push;
                vlan-id $INPUT_VID;
            }
            output-vlan-map pop;
            family ethernet-switching {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-flexible-ethernet`
- `filter` (`$INPUT_FILTER`): required, for each reference; one of `firewall/filter-eswitch-f-elan-evpn-color-blind-default-high`, `firewall/filter-eswitch-f-elan-evpn-pcp-discard-color-blind-default-high`

Not included (not defined in the validated source):
- `filter` `f_elan-evpn` on elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024
Report: https://github.com/Juniper/jvd/issues/new?template=jvd-content.yml&title=Missing%20source%3A%20metro_as_a_service%2Fevo%2Finterfaces%2Fifl-vlan-bridge-vlan-push-eswitch-filter

## evo/interfaces/ifl-vlan-ccc-outer-tag-tpid.conf

```
/*
 * Topic: Cross-connect logical interface with an 802.1ad outer VLAN tag
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 1
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eaccess_evpn-vpws_lsw/ma3_acx7100-48l):
 *   $IFD         e.g. et-0/0/51
 *   $UNIT        e.g. 4082
 *   $VLAN_OUTER  e.g. 4082
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-ccc;
            vlan-tags outer 0x88a8.$VLAN_OUTER;
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-mtu-9102-ether-options-tpid-8100-88a8`

## evo/interfaces/ifl-vlan-ccc-vlan-filter.conf

```
/*
 * Topic: VLAN CCC unit with one VLAN ID, family ccc and an input filter
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_floating_pw/ma1-2_acx7024 eline_evpl_l2vpn_e2e/an3_acx7100-48l
 * Count:
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 1
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 2
 *   eline_evpl_floating_pw/ma1-2_acx7024 1
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 1
 *   total 5
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eline_evpl_evpn_vpws_edge/an3_acx7100-48l):
 *   $IFD           e.g. et-0/0/13
 *   $UNIT          e.g. 4000
 *   $VLAN          e.g. 4000
 *   $INPUT_FILTER  e.g. f_vlan-based_fam_ccc
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-ccc;
            vlan-id $VLAN;
            family ccc {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-flexible-ethernet`
- `filter` (`$INPUT_FILTER`): required, for each reference; one of `firewall/filter-ccc-f-vlan-based-fam-bridge-pcp-discard-color-blind-default-low`, `firewall/filter-ccc-f-vlan-based-fam-ccc-pcp-discard-color-blind-default-high`, `firewall/filter-ccc-f-vlan-based-fam-ccc-pcp-discard-color-blind-default-low`

## evo/interfaces/ifl-vlan-ccc-vlan-list-push-tpid-88a8-filter.conf

```
/*
 * Topic: VLAN CCC unit with a VLAN ID list, input VLAN map push (TPID 0x88a8) and output VLAN map pop, family ccc and an input filter
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 1
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eaccess_evpn-vpws_lsw/ma3_acx7100-48l):
 *   $IFD           e.g. et-0/0/0
 *   $UNIT          e.g. 2500
 *   $VLAN_LIST     e.g. 2500-2599
 *   $INPUT_VID     e.g. 4082
 *   $INPUT_FILTER  e.g. f_vlan-based_fam_ccc
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-ccc;
            vlan-id-list $VLAN_LIST;
            input-vlan-map {
                push;
                tag-protocol-id 0x88a8;
                vlan-id $INPUT_VID;
            }
            output-vlan-map pop;
            family ccc {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-flexible-vlan-tagging-flexible-ethernet-services-mtu-9102-ether-options-tpid-8100-88a8`
- `filter` (`$INPUT_FILTER`): required, for each reference; `firewall/filter-ccc-f-vlan-based-fam-ccc-pcp-discard-color-blind-default-high`

## evo/interfaces/ifl-vlan-ccc-vlan-push-filter.conf

```
/*
 * Topic: VLAN CCC unit with one VLAN ID, input VLAN map push and output VLAN map pop, family ccc and an input filter
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509
 * Count:
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 1
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 1
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 1
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 1
 *   total 4
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l):
 *   $IFD           e.g. et-0/0/13
 *   $UNIT          e.g. 4010
 *   $VLAN          e.g. 4010
 *   $INPUT_VID     e.g. 4080
 *   $INPUT_FILTER  e.g. f_vlan-based_fam_ccc
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-ccc;
            vlan-id $VLAN;
            input-vlan-map {
                push;
                vlan-id $INPUT_VID;
            }
            output-vlan-map pop;
            family ccc {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-flexible-ethernet`
- `filter` (`$INPUT_FILTER`): required, for each reference; one of `firewall/filter-ccc-f-vlan-based-fam-ccc-pcp-discard-color-blind-default-high`, `firewall/filter-ccc-f-vlan-based-fam-ccc-pcp-discard-color-blind-default-low`

## evo/interfaces/physical-mtu.conf

```
/*
 * Topic: Physical interface with MTU 9102
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_ep-lan_evpn_elan/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_l2vpn/an3_acx7100-48l eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2vpn_e2e/an3_acx7100-48l
 * Count:
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 1
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   eline_epl_evpn_vpws/an3_acx7100-48l 1
 *   eline_epl_l2vpn/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 1
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 1
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 1
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 1
 *   total 13
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_ep-lan_evpn_elan/an3_acx7100-48l):
 *   $IFD  e.g. et-0/0/13
 */
interfaces {
    $IFD {
        mtu 9102;
    }
}
```

## evo/interfaces/vlan-bridge-esi-bundle.conf

```
/*
 * Topic: VLAN bridge unit with a VLAN ID list, an all-active ESI, family ethernet-switching and an input filter
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509
 * Count:
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 1
 *   total 2
 * Pair with: none
 * Variables (example values from elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c):
 *   $IFD           e.g. ae67
 *   $UNIT          e.g. 4013
 *   $VLAN_LIST     e.g. 4013-4014
 *   $ESI           e.g. 00:81:10:13:10:10:10:00:00:01
 *   $INPUT_FILTER  e.g. f_elan-evpn
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-bridge;
            vlan-id-list $VLAN_LIST;
            esi {
                $ESI;
                all-active;
            }
            family ethernet-switching {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `filter` (`$INPUT_FILTER`): required, for each reference; `firewall/filter-eswitch-f-elan-evpn-pcp-discard-color-blind-default-high`

## evo/interfaces/vlan-bridge-esi.conf

```
/*
 * Topic: VLAN bridge unit with one VLAN ID, an all-active ESI, family ethernet-switching and an input filter
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509 elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 1
 *   total 7
 * Pair with: none
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c):
 *   $IFD           e.g. ae67
 *   $UNIT          e.g. 4075
 *   $VLAN          e.g. 4075
 *   $ESI           e.g. 00:22:11:77:11:12:a1:00:00:01
 *   $INPUT_FILTER  e.g. f_elan-evpn
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-bridge;
            vlan-id $VLAN;
            esi {
                $ESI;
                all-active;
            }
            family ethernet-switching {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `filter` (`$INPUT_FILTER`): required, for each reference; one of `firewall/filter-eswitch-f-elan-evpn-color-blind-default-high`, `firewall/filter-eswitch-f-elan-evpn-pcp-discard-color-blind-default-high`

## evo/interfaces/vlan-ccc-esi.conf

```
/*
 * Topic: VLAN CCC unit with one VLAN ID, an all-active ESI, family ccc and an input filter
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509
 * Count:
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 1
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 1
 *   total 2
 * Pair with: none
 * Variables (example values from eline_evpl_evpn_vpws_edge/meg1_acx7100-32c):
 *   $IFD           e.g. ae67
 *   $UNIT          e.g. 4000
 *   $VLAN          e.g. 4000
 *   $ESI           e.g. 00:40:11:11:21:22:01:00:00:01
 *   $INPUT_FILTER  e.g. f_vlan-based_fam_ccc
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-ccc;
            vlan-id $VLAN;
            esi {
                $ESI;
                all-active;
            }
            family ccc {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `filter` (`$INPUT_FILTER`): required, for each reference; `firewall/filter-ccc-f-vlan-based-fam-ccc-pcp-discard-color-blind-default-high`

## evo/interfaces/vlan-ccc-vlan-map-esi-1-unit.conf

```
/*
 * Topic: VLAN CCC unit with one VLAN ID, input VLAN map push and output VLAN map pop, an all-active ESI, family ccc and an input filter
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024
 * Count:
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 2
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 2
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 2
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 2
 *   total 11
 * Pair with: none
 * Variables (example values from eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l):
 *   $IFD           e.g. ae11
 *   $UNIT          e.g. 4009
 *   $VLAN          e.g. 4009
 *   $INPUT_VID     e.g. 4094
 *   $ESI           e.g. 00:10:11:49:30:11:01:00:00:00
 *   $INPUT_FILTER  e.g. f_eline-evpn-vpws
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-ccc;
            vlan-id $VLAN;
            input-vlan-map {
                push;
                vlan-id $INPUT_VID;
            }
            output-vlan-map pop;
            esi {
                $ESI;
                all-active;
            }
            family ccc {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `filter` (`$INPUT_FILTER`): required, for each reference; one of `firewall/filter-ccc-f-eline-evpn-vpws-pcp-discard-color-blind-default-high`, `firewall/filter-ccc-f-eline-evpn-vpws-pcp-discard-color-blind-default-low`, `firewall/filter-ccc-f-vlan-based-fam-ccc-pcp-discard-color-blind-default-high`, `firewall/filter-ccc-f-vlan-based-fam-ccc-pcp-discard-color-blind-default-low`

## evo/policy-options/community/cm-l3vpn.conf

```
/*
 * Topic: Per-service L3VPN route-target community
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   total 3
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l):
 *   $L3VPN_ID  e.g. 4075
 *   $RT_AS     e.g. 61535
 *   $RT_ID     e.g. 13075
 */
policy-options {
    community METRO_L3VPN_${L3VPN_ID} members target:$RT_AS:$RT_ID;
}
```

## evo/policy-options/community/cm-service-rt.conf

```
/*
 * Topic: Per-service route-target community
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509 elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509 eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509
 * Count:
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 1
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 1
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 1
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 1
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 1
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 1
 *   total 13
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l):
 *   $INSTANCE_NAME  e.g. evpn_group_80_4013
 *   $RT_AS          e.g. 63535
 *   $RT_ID          e.g. 4013
 */
policy-options {
    community ${INSTANCE_NAME}_RT members target:$RT_AS:$RT_ID;
}
```

## evo/policy-options/policy-statement/ps-export-l2-color.conf

```
/*
 * Topic: Per-service L2 vrf-export policy — service RT plus transport-colour community
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509 elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509 eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509
 * Count:
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 1
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 1
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 1
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 1
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 1
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 1
 *   total 13
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l):
 *   $INSTANCE_NAME    e.g. evpn_group_80_4013
 *   $COLOR_COMMUNITY  e.g. CM-TC-MAP2BRONZE
 */
policy-options {
    policy-statement $INSTANCE_NAME {
        term a {
            then {
                community add ${INSTANCE_NAME}_RT;
                community add $COLOR_COMMUNITY;
                accept;
            }
        }
        term b {
            then reject;
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `community` (`${INSTANCE_NAME}_RT`, `$COLOR_COMMUNITY`): required, for each reference; `policy-options/community/cm-service-rt`

Not included (not defined in the validated source):
- `community` `CM-TC-MAP2BRONZE` on elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l
- `community` `map2bronze` on elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c
- `community` `map2bronze` on elan_evp-lan_evpn-elan_bundle/meg2_acx7509
- `community` `CM-TC-MAP2BRONZE` on elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l
- `community` `CM-TC-MAP2BRONZE` on elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024
- `community` `CM-TC-6000-BRONZE` on elan_evp-lan_vpls_e2e_ms/meg2_acx7509
- `community` `CM-TC-MAP2GOLD` on eline_evpl_evpn_vpws_edge/an3_acx7100-48l
- `community` `map2gold` on eline_evpl_evpn_vpws_edge/meg1_acx7100-32c
- `community` `map2gold` on eline_evpl_evpn_vpws_edge/meg2_acx7509
- `community` `map2bronze` on eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024
- `community` `map2bronze` on eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024
- `community` `map2bronze` on eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c
- `community` `map2bronze` on eline_evpl_evpn-fxc_aware_mh/meg2_acx7509
Report: https://github.com/Juniper/jvd/issues/new?template=jvd-content.yml&title=Missing%20source%3A%20metro_as_a_service%2Fevo%2Fpolicy-options%2Fpolicy-statement%2Fps-export-l2-color

## evo/policy-options/policy-statement/ps-import-l3vpn.conf

```
/*
 * Topic: L3VPN vrf-import policy — accept the per-VRF community only
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   total 3
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l):
 *   $IMPORT_POL     e.g. PS-METRO_L3VPN_4075-IMPORT
 *   $INSTANCE_NAME  e.g. METRO_L3VPN_4075
 */
policy-options {
    policy-statement $IMPORT_POL {
        term L3VPN-CUST {
            from community $INSTANCE_NAME;
            then accept;
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `community` (`$INSTANCE_NAME`): required, for each reference; `policy-options/community/cm-l3vpn`

## evo/policy-options/policy-statement/ps-l3vpn-export-tag-public-routes.conf

```
/*
 * Topic: L3VPN export policy: tag public routes (route filter orlonger) with the CM-L3VPN-PUB and METRO_L3VPN_4075 communities
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   total 3
 * Pair with: none
 *
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l):
 *   $EXPORT_POL  e.g. PS-METRO_L3VPN_4075-EXPORT
 *   $PREFIX      e.g. 203.0.113.0/24
 *   $L3VPN_ID    e.g. 4075
 */
policy-options {
    policy-statement $EXPORT_POL {
        term tag-public-routes {
            from {
                route-filter $PREFIX orlonger;
            }
            then {
                community add CM-L3VPN-PUB;
                community add METRO_L3VPN_${L3VPN_ID};
                accept;
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `community` (`CM-L3VPN-PUB`, `METRO_L3VPN_$L3VPN_ID`): required, for each reference; `policy-options/community/cm-l3vpn`

Not included (not defined in the validated source):
- `community` `CM-L3VPN-PUB` on elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l
- `community` `CM-L3VPN-PUB` on elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c
- `community` `CM-L3VPN-PUB` on elan_evp-lan_evpn-elan_type-5/meg2_acx7509
Report: https://github.com/Juniper/jvd/issues/new?template=jvd-content.yml&title=Missing%20source%3A%20metro_as_a_service%2Fevo%2Fpolicy-options%2Fpolicy-statement%2Fps-l3vpn-export-tag-public-routes

## evo/protocols/l2circuit-lsw.conf

```
/*
 * Topic: L2Circuit local-switching (port-to-port cross-connect on a single PE; MEF E-Access hand-off pattern) (EVO)
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_l2ckt_lsw/ma3_acx7100-48l
 * Count:
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eaccess_l2ckt_lsw/ma3_acx7100-48l):
 *   $AC_INTF_1  e.g. et-0/0/0
 *   $UNIT_1     e.g. 2500
 *   $AC_INTF_2  e.g. et-0/0/51
 *   $UNIT_2     e.g. 4082
 */
protocols {
    l2circuit {
        local-switching {
            interface $AC_INTF_1.$UNIT_1 {
                end-interface {
                    interface $AC_INTF_2.$UNIT_2;
                }
                ignore-mtu-mismatch;
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_INTF_1.$UNIT_1`, `$AC_INTF_2.$UNIT_2`): required, for each reference; one of `interfaces/ifl-vlan-ccc-outer-tag-tpid`, `interfaces/ifl-vlan-ccc-vlan-list-push-tpid-88a8-filter`

## evo/routing-instances/evpn-elan/ri-evpn-elan-irb.conf

```
/*
 * Topic: EVPN-ELAN with mac-vrf and IRB integration
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   total 3
 * Pair with: none
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l):
 *   $INSTANCE_NAME    e.g. evpn_group_60_4075
 *   $LOOPBACK_V4      e.g. 10.0.0.2
 *   $RD_SUB_ASSIGNED  e.g. 14075
 *   $RT_AS            e.g. 61535
 *   $RT_ID            e.g. 14075
 *   $BD_NAME          e.g. V4000
 *   $VLAN_BD          e.g. 4075
 *   $AC_IFL           e.g. et-0/0/13.4075
 *   $IRB_UNIT         e.g. 4075
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type mac-vrf;
        protocols {
            evpn {
                encapsulation mpls;
                default-gateway do-not-advertise;
                normalization;
                no-control-word;
            }
        }
        service-type vlan-based;
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-target target:$RT_AS:$RT_ID;
        vlans {
            $BD_NAME {
                vlan-id $VLAN_BD;
                interface $AC_IFL;
                l3-interface irb.$IRB_UNIT;
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`, `irb.$IRB_UNIT`): required, for each reference; one of `interfaces/ifl-irb-inet-mac`, `interfaces/ifl-irb-virtual-gateway`, `interfaces/ifl-vlan-bridge-vlan-eswitch-filter`, `interfaces/vlan-bridge-esi`

## evo/routing-instances/evpn-elan/ri-evpn-port-based.conf

```
/*
 * Topic: Port-based EVPN E-LAN — whole-UNI attachment circuit (mac-vrf + service-type vlan-bundle, EVO ACX)
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_ep-lan_evpn_elan/an3_acx7100-48l elan_ep-lan_evpn_elan/ma1-2_acx7024
 * Count:
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 1
 *   total 2
 * Pair with: none
 * Variables (example values from elan_ep-lan_evpn_elan/an3_acx7100-48l):
 *   $INSTANCE_NAME    e.g. MEF_EVPN_ELAN_PORT_BASED
 *   $LOOPBACK_V4      e.g. 10.0.0.2
 *   $RD_SUB_ASSIGNED  e.g. 4014
 *   $RT_AS            e.g. 63535
 *   $RT_ID            e.g. 4014
 *   $BD_NAME          e.g. v-2
 *   $AC_IFL           e.g. et-0/0/13.0
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type mac-vrf;
        protocols {
            evpn;
        }
        service-type vlan-bundle;
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-target target:$RT_AS:$RT_ID;
        vlans {
            $BD_NAME {
                interface $AC_IFL;
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`): required, for each reference; one of `interfaces/ifl-unit-0-family-eswitch-filter-description`, `interfaces/ifl-unit-0-family-eswitch-filter`

## evo/routing-instances/evpn-elan/ri-mac-vrf-vlan-bundle-no-control-word.conf

```
/*
 * Topic: EVPN MAC-VRF instance, VLAN-bundle service type, no control word, one VLAN with one interface (port-based EP-LAN)
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_ep-lan_evpn_elan/ma1-2_acx7024
 * Count:
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 1
 *   total 1
 * Pair with: none
 * Variables (example values from elan_ep-lan_evpn_elan/ma1-2_acx7024):
 *   $INSTANCE_NAME    e.g. MEF_EVPN_ELAN_PORT_BASED
 *   $LOOPBACK_V4      e.g. 10.0.0.18
 *   $RD_SUB_ASSIGNED  e.g. 4014
 *   $RT_AS            e.g. 63535
 *   $RT_ID            e.g. 4014
 *   $BD_NAME          e.g. v-2
 *   $AC_IFL           e.g. et-0/0/13.0
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type mac-vrf;
        protocols {
            evpn {
                no-control-word;
            }
        }
        service-type vlan-bundle;
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-target target:$RT_AS:$RT_ID;
        vlans {
            $BD_NAME {
                interface $AC_IFL;
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`): required, for each reference; `interfaces/ifl-unit-0-family-eswitch-filter`

## evo/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-aware-2-uni-export.conf

```
/*
 * Topic: VLAN-aware EVPN-VPWS instance cross-connecting two attachment circuits, with vrf-export
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509
 * Count:
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 1
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 1
 *   total 4
 * Pair with: none
 * Variables (example values from eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024):
 *   $INSTANCE_NAME    e.g. evpn_vpws_fxc_aware
 *   $AC_IFL_A         e.g. ae12.4001
 *   $SVC_ID_LOCAL_A   e.g. 2
 *   $SVC_ID_REMOTE_A  e.g. 1
 *   $AC_IFL_B         e.g. ae12.4002
 *   $SVC_ID_LOCAL_B   e.g. 22
 *   $SVC_ID_REMOTE_B  e.g. 11
 *   $LOOPBACK_V4      e.g. 10.0.0.17
 *   $RD_SUB_ASSIGNED  e.g. 5501
 *   $RT_AS            e.g. 63536
 *   $RT_ID            e.g. 55100
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type evpn-vpws;
        protocols {
            evpn {
                interface $AC_IFL_A {
                    vpws-service-id {
                        local $SVC_ID_LOCAL_A;
                        remote $SVC_ID_REMOTE_A;
                    }
                }
                interface $AC_IFL_B {
                    vpws-service-id {
                        local $SVC_ID_LOCAL_B;
                        remote $SVC_ID_REMOTE_B;
                    }
                }
                flexible-cross-connect-vlan-aware;
            }
        }
        interface $AC_IFL_A;
        interface $AC_IFL_B;
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-export $INSTANCE_NAME;
        vrf-target target:$RT_AS:$RT_ID;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `policy-community`: required, all related; one of `policy-options/community/cm-l3vpn`, `policy-options/community/cm-service-rt`
- `logical-interface` (`$AC_IFL_A`, `$AC_IFL_B`): required, for each reference; `interfaces/vlan-ccc-vlan-map-esi-1-unit`
- `policy-statement` (`$INSTANCE_NAME`): required, for each reference; `policy-options/policy-statement/ps-export-l2-color`

## evo/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-unaware-2-interfaces.conf

```
/*
 * Topic: EVPN-VPWS flexible cross-connect, VLAN-unaware, one group with two interfaces and local/remote service IDs
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l
 * Count:
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 1
 *   total 1
 * Pair with: none
 * Peers with:
 *   [eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l] <-> [eline_evpl_evpn-fxc_unaware_sh/mse1_mx304]
 * Variables (example values from eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l):
 *   $INSTANCE_NAME    e.g. evpn_group_4007
 *   $AC_IFL_1         e.g. et-0/0/13.4007
 *   $AC_IFL_2         e.g. et-0/0/13.4008
 *   $SVC_ID_LOCAL     e.g. 1
 *   $SVC_ID_REMOTE    e.g. 2
 *   $LOOPBACK_V4      e.g. 10.0.0.2
 *   $RD_SUB_ASSIGNED  e.g. 40001
 *   $RT_AS            e.g. 63535
 *   $RT_ID            e.g. 40001
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type evpn-vpws;
        protocols {
            evpn {
                flexible-cross-connect-vlan-unaware;
                group fxc {
                    interface $AC_IFL_1;
                    interface $AC_IFL_2;
                    service-id {
                        local $SVC_ID_LOCAL;
                        remote $SVC_ID_REMOTE;
                    }
                }
            }
        }
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-target target:$RT_AS:$RT_ID;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL_1`, `$AC_IFL_2`): required, for each reference; `interfaces/ifl-vlan-ccc-vlan-filter`

## evo/routing-instances/evpn-vpws/ri-evpn-vpws-2-uni-control-word.conf

```
/*
 * Topic: EVPN-VPWS instance cross-connecting two attachment circuits with a control word
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 1
 *   total 1
 * Pair with: none
 * Variables (example values from eaccess_evpn-vpws_lsw/ma3_acx7100-48l):
 *   $INSTANCE_NAME    e.g. lsw_evpn_vpws_group_90_4082
 *   $AC_IFL_A         e.g. et-0/0/0.2500
 *   $SVC_ID_LOCAL_A   e.g. 22
 *   $SVC_ID_REMOTE_A  e.g. 11
 *   $AC_IFL_B         e.g. et-0/0/51.4082
 *   $SVC_ID_LOCAL_B   e.g. 11
 *   $SVC_ID_REMOTE_B  e.g. 22
 *   $LOOPBACK_V4      e.g. 10.0.0.15
 *   $RD_SUB_ASSIGNED  e.g. 4082
 *   $RT_AS            e.g. 63533
 *   $RT_ID            e.g. 4082
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type evpn-vpws;
        protocols {
            evpn {
                interface $AC_IFL_A {
                    vpws-service-id {
                        local $SVC_ID_LOCAL_A;
                        remote $SVC_ID_REMOTE_A;
                    }
                }
                interface $AC_IFL_B {
                    vpws-service-id {
                        local $SVC_ID_LOCAL_B;
                        remote $SVC_ID_REMOTE_B;
                    }
                }
                control-word;
            }
        }
        interface $AC_IFL_A;
        interface $AC_IFL_B;
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-target target:$RT_AS:$RT_ID;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL_A`, `$AC_IFL_B`): required, for each reference; one of `interfaces/ifl-vlan-ccc-outer-tag-tpid`, `interfaces/ifl-vlan-ccc-vlan-list-push-tpid-88a8-filter`

## evo/routing-instances/l3vpn/ri-l3vpn-evpn-vrf-policy-rt.conf

```
/*
 * Topic: L3VPN VRF with EVPN Type-5, policy-controlled RT plus a direct vrf-target
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   total 2
 * Pair with: none
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c):
 *   $INSTANCE_NAME  e.g. METRO_L3VPN_4075
 *   $ROUTER_ID      e.g. 10.0.0.6
 *   $IRB_UNIT       e.g. 4075
 *   $RD             e.g. 61000:13075
 *   $IMPORT_POL     e.g. PS-METRO_L3VPN_4075-IMPORT
 *   $EXPORT_POL     e.g. PS-METRO_L3VPN_4075-EXPORT
 *   $RT_AS          e.g. 61535
 *   $RT_ID          e.g. 13075
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type vrf;
        routing-options {
            router-id $ROUTER_ID;
        }
        protocols {
            evpn {
                ip-prefix-routes {
                    advertise direct-nexthop;
                    encapsulation mpls;
                }
            }
        }
        interface irb.$IRB_UNIT;
        route-distinguisher $RD;
        vrf-import $IMPORT_POL;
        vrf-export $EXPORT_POL;
        vrf-target target:$RT_AS:$RT_ID;
        vrf-table-label;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `irb-service`: required, all related; one of 16 providers listed in MANIFEST.json
- `policy-community`: required, all related; one of `policy-options/community/cm-l3vpn`, `policy-options/community/cm-service-rt`
- `logical-interface` (`irb.$IRB_UNIT`): required, for each reference; `interfaces/ifl-irb-virtual-gateway`
- `policy-statement` (`$IMPORT_POL`, `$EXPORT_POL`): required, for each reference; one of `policy-options/policy-statement/ps-import-l3vpn`, `policy-options/policy-statement/ps-l3vpn-export-tag-public-routes`

## evo/routing-instances/l3vpn/ri-l3vpn-evpn-vrf-policy.conf

```
/*
 * Topic: L3VPN VRF with EVPN Type-5 (IP-prefix routes), policy-controlled RT
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   total 1
 * Pair with: none
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l):
 *   $INSTANCE_NAME  e.g. METRO_L3VPN_4075
 *   $ROUTER_ID      e.g. 10.0.0.2
 *   $IRB_UNIT       e.g. 4075
 *   $RD             e.g. 63000:13075
 *   $IMPORT_POL     e.g. PS-METRO_L3VPN_4075-IMPORT
 *   $EXPORT_POL     e.g. PS-METRO_L3VPN_4075-EXPORT
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type vrf;
        routing-options {
            router-id $ROUTER_ID;
        }
        protocols {
            evpn {
                ip-prefix-routes {
                    advertise direct-nexthop;
                    encapsulation mpls;
                }
            }
        }
        interface irb.$IRB_UNIT;
        route-distinguisher $RD;
        vrf-import $IMPORT_POL;
        vrf-export $EXPORT_POL;
        vrf-table-label;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `irb-service`: required, all related; one of 16 providers listed in MANIFEST.json
- `policy-community`: required, all related; one of `policy-options/community/cm-l3vpn`, `policy-options/community/cm-service-rt`
- `logical-interface` (`irb.$IRB_UNIT`): required, for each reference; `interfaces/ifl-irb-inet-mac`
- `policy-statement` (`$IMPORT_POL`, `$EXPORT_POL`): required, for each reference; one of `policy-options/policy-statement/ps-import-l3vpn`, `policy-options/policy-statement/ps-l3vpn-export-tag-public-routes`

## evo/services/bgp-vpls-p2p.conf

```
/*
 * Topic: BGP-VPLS virtual-switch instance with a single-VLAN bridge
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 1
 *   total 1
 * Pair with: none
 * Variables (example values from eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024):
 *   $INSTANCE_NAME     e.g. vpls_group_4005
 *   $VPLS_SITE         e.g. r18
 *   $VPLS_SITE_ID      e.g. 5
 *   $SITE_RANGE        e.g. 2
 *   $LABEL_BLOCK_SIZE  e.g. 2
 *   $RD                e.g. 10.0.0.18:44444
 *   $RT_AS             e.g. 64535
 *   $RT_ID             e.g. 44444
 *   $BD_NAME           e.g. vlan4005
 *   $AC_IFL            e.g. et-0/0/12.4005
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type virtual-switch;
        protocols {
            vpls {
                site $VPLS_SITE {
                    site-identifier $VPLS_SITE_ID;
                }
                service-type single;
                site-range $SITE_RANGE;
                label-block-size $LABEL_BLOCK_SIZE;
                no-tunnel-services;
            }
        }
        route-distinguisher $RD;
        vrf-target target:$RT_AS:$RT_ID;
        vlans {
            $BD_NAME {
                interface $AC_IFL;
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`): required, for each reference; `interfaces/ifl-vlan-bridge-vlan-eswitch-filter`

## evo/services/bgp-vpls.conf

```
/*
 * Topic: BGP-VPLS (RFC 4761 Kompella-signaled VPLS) on EVO ACX
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509
 * Count:
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 1
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 1
 *   total 3
 * Pair with: none
 * Variables (example values from elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l):
 *   $INSTANCE_NAME  e.g. vpls_group_103_4012
 *   $L2VPN_SITE     e.g. r2
 *   $SITE_ID        e.g. 1
 *   $RD             e.g. 63535:1894012
 *   $RT_AS          e.g. 63535
 *   $RT_ID          e.g. 1094012
 *   $BD_NAME        e.g. vlan4012
 *   $AC_IFL         e.g. et-0/0/13.4012
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type virtual-switch;
        protocols {
            vpls {
                site $L2VPN_SITE {
                    site-identifier $SITE_ID;
                }
                service-type single;
                site-range 10;
                label-block-size 8;
                no-tunnel-services;
            }
        }
        route-distinguisher $RD;
        vrf-export $INSTANCE_NAME;
        vrf-target target:$RT_AS:$RT_ID;
        vlans {
            $BD_NAME {
                interface $AC_IFL;
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `policy-community`: required, all related; one of `policy-options/community/cm-l3vpn`, `policy-options/community/cm-service-rt`
- `logical-interface` (`$AC_IFL`): required, for each reference; `interfaces/ifl-vlan-bridge-vlan-push-eswitch-filter`
- `policy-statement` (`$INSTANCE_NAME`): required, for each reference; `policy-options/policy-statement/ps-export-l2-color`

## evo/services/evpn-elan-vlan-based.conf

```
/*
 * Topic: EVPN MAC-VRF instance, VLAN-based service type, MPLS, no control word, one VLAN (vlan-id none) with one interface
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509
 * Count:
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 1
 *   total 5
 * Pair with: none
 * Variables (example values from elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l):
 *   $INSTANCE_NAME    e.g. evpn_group_90_4011
 *   $LOOPBACK_V4      e.g. 10.0.0.2
 *   $RD_SUB_ASSIGNED  e.g. 64011
 *   $RT_AS            e.g. 63535
 *   $RT_ID            e.g. 64011
 *   $BD_NAME          e.g. BD_evpn_group_90_4011
 *   $AC_IFL           e.g. ae11.4011
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type mac-vrf;
        protocols {
            evpn {
                encapsulation mpls;
                no-control-word;
            }
        }
        service-type vlan-based;
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-target target:$RT_AS:$RT_ID;
        vlans {
            $BD_NAME {
                vlan-id none;
                interface $AC_IFL;
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`): required, for each reference; `interfaces/vlan-bridge-esi`

## evo/services/evpn-elan-vlan-bundle.conf

```
/*
 * Topic: VLAN-bundle EVPN E-LAN — selected customer VLANs share one MAC-VRF
 * Seen on:
 *   Junos: (none)
 *   EVO: elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509
 * Count:
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 1
 *   total 3
 * Pair with: none
 * Variables (example values from elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l):
 *   $INSTANCE_NAME    e.g. evpn_group_80_4013
 *   $LOOPBACK_V4      e.g. 10.0.0.2
 *   $RD_SUB_ASSIGNED  e.g. 4013
 *   $RT_AS            e.g. 63535
 *   $RT_ID            e.g. 4013
 *   $BD_NAME          e.g. BD_evpn_group_80_4013
 *   $AC_IFL           e.g. et-0/0/13.4013
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type mac-vrf;
        protocols {
            evpn {
                encapsulation mpls;
            }
        }
        service-type vlan-bundle;
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-export $INSTANCE_NAME;
        vrf-target target:$RT_AS:$RT_ID;
        vlans {
            $BD_NAME {
                interface $AC_IFL;
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `policy-community`: required, all related; one of `policy-options/community/cm-l3vpn`, `policy-options/community/cm-service-rt`
- `logical-interface` (`$AC_IFL`): required, for each reference; one of `interfaces/ifl-vlan-bridge-vlan-list-eswitch-filter`, `interfaces/vlan-bridge-esi-bundle`
- `policy-statement` (`$INSTANCE_NAME`): required, for each reference; `policy-options/policy-statement/ps-export-l2-color`

## evo/services/evpn-vpws-port-based.conf

```
/*
 * Topic: EVPN-VPWS routing-instance (MEF E-Line)
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l
 * Count:
 *   eline_epl_evpn_vpws/an3_acx7100-48l 1
 *   eline_epl_evpn_vpws/ma1-1_acx7024 1
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 1
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 1
 *   total 6
 * Pair with: none
 * Variables (example values from eline_epl_evpn_vpws/an3_acx7100-48l):
 *   $INSTANCE_NAME       e.g. MEF_EVPN_VPWS_PORT_BASED
 *   $AC_IFL              e.g. et-0/0/13.0
 *   $VPWS_SVC_ID_LOCAL   e.g. 1
 *   $VPWS_SVC_ID_REMOTE  e.g. 2
 *   $LOOPBACK_V4         e.g. 10.0.0.2
 *   $RD_SUB_ASSIGNED     e.g. 55555
 *   $RT_AS               e.g. 63535
 *   $RT_ID               e.g. 55555
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type evpn-vpws;
        protocols {
            evpn {
                interface $AC_IFL {
                    vpws-service-id {
                        local $VPWS_SVC_ID_LOCAL;
                        remote $VPWS_SVC_ID_REMOTE;
                    }
                }
            }
        }
        interface $AC_IFL;
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-target target:$RT_AS:$RT_ID;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`): required, for each reference; one of `interfaces/ifl-unit-0-family-ccc-filter`, `interfaces/ifl-vlan-ccc-vlan-push-filter`, `interfaces/vlan-ccc-vlan-map-esi-1-unit`

## evo/services/evpn-vpws-vlan-based.conf

```
/*
 * Topic: EVPN-VPWS routing-instance with a per-instance vrf-export policy
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509
 * Count:
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 1
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 1
 *   total 3
 * Pair with: none
 * Variables (example values from eline_evpl_evpn_vpws_edge/an3_acx7100-48l):
 *   $INSTANCE_NAME       e.g. evpn_group_edge_4000
 *   $AC_IFL              e.g. et-0/0/13.4000
 *   $VPWS_SVC_ID_LOCAL   e.g. 1
 *   $VPWS_SVC_ID_REMOTE  e.g. 2
 *   $LOOPBACK_V4         e.g. 10.0.0.2
 *   $RD_SUB_ASSIGNED     e.g. 33300
 *   $RT_AS               e.g. 63535
 *   $RT_ID               e.g. 33300
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type evpn-vpws;
        protocols {
            evpn {
                interface $AC_IFL {
                    vpws-service-id {
                        local $VPWS_SVC_ID_LOCAL;
                        remote $VPWS_SVC_ID_REMOTE;
                    }
                }
            }
        }
        interface $AC_IFL;
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-export $INSTANCE_NAME;
        vrf-target target:$RT_AS:$RT_ID;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `policy-community`: required, all related; one of `policy-options/community/cm-l3vpn`, `policy-options/community/cm-service-rt`
- `logical-interface` (`$AC_IFL`): required, for each reference; one of `interfaces/ifl-vlan-ccc-vlan-filter`, `interfaces/vlan-ccc-esi`
- `policy-statement` (`$INSTANCE_NAME`): required, for each reference; `policy-options/policy-statement/ps-export-l2-color`

## evo/services/l2circuit-floating-pw.conf

```
/*
 * Topic: Static-label Ethernet VLAN pseudowire
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_floating_pw/ma1-2_acx7024
 * Count:
 *   eline_evpl_floating_pw/ma1-2_acx7024 1
 *   total 1
 * Pair with: none
 * Variables (example values from eline_evpl_floating_pw/ma1-2_acx7024):
 *   $REMOTE_PE_V4  e.g. 1.1.10.10
 *   $AC_IFL        e.g. et-0/0/12.4004
 *   $LABEL_IN      e.g. 1000022
 *   $LABEL_OUT     e.g. 1000022
 *   $VC_ID         e.g. 10120
 */
protocols {
    l2circuit {
        neighbor $REMOTE_PE_V4 {
            interface $AC_IFL {
                static {
                    incoming-label $LABEL_IN;
                    outgoing-label $LABEL_OUT;
                }
                virtual-circuit-id $VC_ID;
                encapsulation-type ethernet-vlan;
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`): required, for each reference; `interfaces/ifl-vlan-ccc-vlan-filter`

## evo/services/l2circuit-hsb-hub.conf

```
/*
 * Topic: L2 circuit to a primary neighbor with a hot-standby backup neighbor: control word, flow label, Ethernet VLAN encapsulation, MTU mismatch ignored, pseudowire status TLV
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_l2ckt_hsb/an3_acx7100-48l
 * Count:
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 1
 *   total 1
 * Pair with: none
 * Variables (example values from eline_evpl_l2ckt_hsb/an3_acx7100-48l):
 *   $REMOTE_PE_V4     e.g. 10.0.0.6
 *   $AC_IFL           e.g. et-0/0/13.4006
 *   $VC_ID            e.g. 2006
 *   $BACKUP_LOOPBACK  e.g. 10.0.0.7
 *   $VC_ID_BACKUP     e.g. 3333
 */
protocols {
    l2circuit {
        neighbor $REMOTE_PE_V4 {
            interface $AC_IFL {
                virtual-circuit-id $VC_ID;
                control-word;
                flow-label-transmit;
                flow-label-receive;
                encapsulation-type ethernet-vlan;
                ignore-mtu-mismatch;
                pseudowire-status-tlv;
                backup-neighbor $BACKUP_LOOPBACK {
                    virtual-circuit-id $VC_ID_BACKUP;
                    hot-standby;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`): required, for each reference; `interfaces/ifl-vlan-ccc-vlan-push-filter`

## evo/services/l2circuit-hsb-pe.conf

```
/*
 * Topic: L2circuit hot-standby PE signalling hot-standby-vc-on (MEF E-Line / EVPL)
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509
 * Count:
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 1
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 1
 *   total 2
 * Pair with: none
 * Variables (example values from eline_evpl_l2ckt_hsb/meg1_acx7100-32c):
 *   $HUB_LOOPBACK  e.g. 10.0.0.2
 *   $AC_INTF       e.g. et-0/0/28:2
 *   $UNIT          e.g. 4006
 *   $VC_ID         e.g. 2006
 */
protocols {
    l2circuit {
        neighbor $HUB_LOOPBACK {
            interface $AC_INTF.$UNIT {
                virtual-circuit-id $VC_ID;
                control-word;
                flow-label-transmit;
                flow-label-receive;
                encapsulation-type ethernet-vlan;
                ignore-encapsulation-mismatch;
                ignore-mtu-mismatch;
                pseudowire-status-tlv {
                    hot-standby-vc-on;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_INTF.$UNIT`): required, for each reference; `interfaces/ifl-vlan-ccc-vlan-push-filter`

## evo/services/l2vpn-kompella-port-based.conf

```
/*
 * Topic: BGP L2VPN (Kompella) instance, Ethernet encapsulation, one site with one interface, no control word, flow label transmit and receive
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_epl_l2vpn/an3_acx7100-48l
 * Count:
 *   eline_epl_l2vpn/an3_acx7100-48l 1
 *   total 1
 * Pair with: none
 * Peers with:
 *   [eline_epl_l2vpn/an3_acx7100-48l] <-> [eline_epl_l2vpn/ma5_mx204]
 * Variables (example values from eline_epl_l2vpn/an3_acx7100-48l):
 *   $INSTANCE_NAME         e.g. MEF_L2VPN_PORT_BASED
 *   $L2VPN_SITE            e.g. r19
 *   $AC_IFL                e.g. et-0/0/13.0
 *   $L2VPN_REMOTE_SITE_ID  e.g. 1119
 *   $L2VPN_LOCAL_SITE_ID   e.g. 1102
 *   $RD_SUB_ASSIGNED       e.g. 110000
 *   $RT_AS                 e.g. 63535
 *   $RT_ID                 e.g. 100000
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type l2vpn;
        protocols {
            l2vpn {
                site $L2VPN_SITE {
                    interface $AC_IFL {
                        remote-site-id $L2VPN_REMOTE_SITE_ID;
                    }
                    site-identifier $L2VPN_LOCAL_SITE_ID;
                }
                encapsulation-type ethernet;
                no-control-word;
                flow-label-transmit;
                flow-label-receive;
            }
        }
        interface $AC_IFL;
        route-distinguisher 63535:$RD_SUB_ASSIGNED;
        vrf-target target:$RT_AS:$RT_ID;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`): required, for each reference; `interfaces/ifl-unit-0-family-ccc-filter`

## evo/services/l2vpn-kompella-vlan-based.conf

```
/*
 * Topic: BGP L2VPN instance with VLAN-preserving encapsulation
 * Seen on:
 *   Junos: (none)
 *   EVO: eline_evpl_l2vpn_e2e/an3_acx7100-48l
 * Count:
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 1
 *   total 1
 * Pair with: none
 * Peers with:
 *   [eline_evpl_l2vpn_e2e/an3_acx7100-48l] <-> [eline_evpl_l2vpn_e2e/ma5_mx204]
 * Variables (example values from eline_evpl_l2vpn_e2e/an3_acx7100-48l):
 *   $INSTANCE_NAME         e.g. l2vpn_group_200
 *   $L2VPN_SITE            e.g. r2
 *   $AC_IFL                e.g. et-0/0/13.200
 *   $L2VPN_REMOTE_SITE_ID  e.g. 1119
 *   $L2VPN_LOCAL_SITE_ID   e.g. 1102
 *   $RD                    e.g. 63535:102000
 *   $RT                    e.g. 63535:102000
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type l2vpn;
        protocols {
            l2vpn {
                site $L2VPN_SITE {
                    interface $AC_IFL {
                        remote-site-id $L2VPN_REMOTE_SITE_ID;
                    }
                    site-identifier $L2VPN_LOCAL_SITE_ID;
                }
                encapsulation-type ethernet-vlan;
                no-control-word;
            }
        }
        interface $AC_IFL;
        route-distinguisher $RD;
        vrf-target target:$RT;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`): required, for each reference; `interfaces/ifl-vlan-ccc-vlan-filter`

## evo/system/packet-forwarding-options-mef-forwarding-profile.conf

```
/*
 * Topic: MEF forwarding profile (packet-forwarding-options)
 * Seen on:
 *   Junos: (none)
 *   EVO: eaccess_evpn-vpws_lsw/ma3_acx7100-48l eaccess_l2ckt_lsw/ma3_acx7100-48l elan_ep-lan_evpn_elan/an3_acx7100-48l elan_ep-lan_evpn_elan/ma1-2_acx7024 elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c elan_evp-lan_evpn-elan_bundle/meg2_acx7509 elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c elan_evp-lan_evpn-elan_type-5/meg2_acx7509 elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 elan_evp-lan_vpls_e2e_ms/meg2_acx7509 eline_epl_evpn_vpws/an3_acx7100-48l eline_epl_evpn_vpws/ma1-1_acx7024 eline_epl_l2vpn/an3_acx7100-48l eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l eline_evpl_evpn_vpws_edge/an3_acx7100-48l eline_evpl_evpn_vpws_edge/meg1_acx7100-32c eline_evpl_evpn_vpws_edge/meg2_acx7509 eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l eline_evpl_floating_pw/ma1-2_acx7024 eline_evpl_l2ckt_hsb/an3_acx7100-48l eline_evpl_l2ckt_hsb/meg1_acx7100-32c eline_evpl_l2ckt_hsb/meg2_acx7509 eline_evpl_l2vpn_e2e/an3_acx7100-48l eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024
 * Count:
 *   eaccess_evpn-vpws_lsw/ma3_acx7100-48l 1
 *   eaccess_l2ckt_lsw/ma3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/an3_acx7100-48l 1
 *   elan_ep-lan_evpn_elan/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_bundle/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_type-5/meg2_acx7509 1
 *   elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c 1
 *   elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 1
 *   elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l 1
 *   elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 1
 *   elan_evp-lan_vpls_e2e_ms/meg2_acx7509 1
 *   eline_epl_evpn_vpws/an3_acx7100-48l 1
 *   eline_epl_evpn_vpws/ma1-1_acx7024 1
 *   eline_epl_l2vpn/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_edge/meg1_acx7100-32c 1
 *   eline_evpl_evpn_vpws_edge/meg2_acx7509 1
 *   eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 1
 *   eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 1
 *   eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 1
 *   eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c 1
 *   eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 1
 *   eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l 1
 *   eline_evpl_floating_pw/ma1-2_acx7024 1
 *   eline_evpl_l2ckt_hsb/an3_acx7100-48l 1
 *   eline_evpl_l2ckt_hsb/meg1_acx7100-32c 1
 *   eline_evpl_l2ckt_hsb/meg2_acx7509 1
 *   eline_evpl_l2vpn_e2e/an3_acx7100-48l 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 1
 *   total 39
 * Pair with: none
 * Variables: none
 */
system {
    packet-forwarding-options {
        mef-forwarding-profile;
    }
}
```

## junos/bridge-domains/bridge-domain-local-switch.conf

```
/*
 * Topic: Bridge domain locally switching two attachment circuits
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 1
 *   eaccess_l2ckt_lsw/ma5_mx204 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eaccess_evpn-vpws_lsw/ma5_mx204):
 *   $BD_NAME    e.g. bd_group_lsw_4082
 *   $AC_IFL_A   e.g. et-0/0/2.4082
 *   $AC_IFL_B   e.g. xe-0/1/0.4082
 */
bridge-domains {
    $BD_NAME {
        interface $AC_IFL_A;
        interface $AC_IFL_B;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL_A`, `$AC_IFL_B`): required, for each reference; one of `interfaces/ifl-vlan-bridge-outer-tag-tpid-bridge-filter`, `interfaces/ifl-vlan-bridge-outer-tag-tpid`

## junos/class-of-service/forwarding-classes/fc-8class-model.conf

```
/*
 * Topic: Eight forwarding classes, one per queue
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204 elan_ep-lan_evpn_elan/ma5_mx204 elan_evp-lan_evpn-elan_type-5/mse1_mx304 elan_evp-lan_evpn-elan_vlan-based/an1_mx204 elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 eline_epl_l2vpn/ma5_mx204 eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 eline_evpl_evpn_vpws_mh_e2e/an1_mx204 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 eline_evpl_evpn_vpws_sh_fabric/an4_acx710 eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304 eline_evpl_l2vpn_e2e/ma5_mx204 eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/ma5_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 1
 *   eaccess_l2ckt_lsw/ma5_mx204 1
 *   elan_ep-lan_evpn_elan/ma5_mx204 1
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   elan_evp-lan_evpn-elan_vlan-based/an1_mx204 1
 *   elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 1
 *   eline_epl_l2vpn/ma5_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an1_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 1
 *   eline_evpl_evpn_vpws_sh_fabric/an4_acx710 1
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 1
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   eline_evpl_l2vpn_e2e/ma5_mx204 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/ma4_mx204 1
 *   etree_evp-tree_evpn-etree/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/mse1_mx304 1
 *   etree_evp-tree_evpn-etree/mse2_mx304 1
 *   total 19
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
class-of-service {
    forwarding-classes {
        class FC-SIGNALING queue-num 7;
        class FC-LLQ queue-num 6;
        class FC-REALTIME queue-num 5;
        class FC-HIGH queue-num 4;
        class FC-CONTROL queue-num 3;
        class FC-MEDIUM queue-num 2;
        class FC-LOW queue-num 1;
        class FC-BEST-EFFORT queue-num 0;
    }
}
```

## junos/class-of-service/interfaces/ifd-scheduler-map.conf

```
/*
 * Topic: Scheduler map on an interface
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204 elan_ep-lan_evpn_elan/ma5_mx204 elan_evp-lan_evpn-elan_type-5/mse1_mx304 elan_evp-lan_evpn-elan_vlan-based/an1_mx204 elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 eline_epl_l2vpn/ma5_mx204 eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 eline_evpl_evpn_vpws_mh_e2e/an1_mx204 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 eline_evpl_evpn_vpws_sh_fabric/an4_acx710 eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304 eline_evpl_l2vpn_e2e/ma5_mx204 eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/ma5_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 5
 *   eaccess_l2ckt_lsw/ma5_mx204 5
 *   elan_ep-lan_evpn_elan/ma5_mx204 4
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 9
 *   elan_evp-lan_evpn-elan_vlan-based/an1_mx204 3
 *   elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 3
 *   eline_epl_l2vpn/ma5_mx204 4
 *   eline_evpl_evpn_vpws_mh_e2e/an1_mx204 3
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 3
 *   eline_evpl_evpn_vpws_sh_fabric/an4_acx710 3
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 9
 *   eline_evpl_floating_pw/mse1_mx304 9
 *   eline_evpl_floating_pw/mse2_mx304 7
 *   eline_evpl_l2vpn_e2e/ma5_mx204 4
 *   eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 4
 *   etree_evp-tree_evpn-etree/ma4_mx204 4
 *   etree_evp-tree_evpn-etree/ma5_mx204 4
 *   etree_evp-tree_evpn-etree/mse1_mx304 9
 *   etree_evp-tree_evpn-etree/mse2_mx304 7
 *   total 99
 * Pair with:
 *  - junos/class-of-service/scheduler-maps/sm-5g-scheduler.conf
 *
 * Peers with: n/a
 * Variables (example values from eaccess_evpn-vpws_lsw/ma5_mx204):
 *   $COS_INTF  e.g. et-0/0/1
 */
class-of-service {
    interfaces {
        $COS_INTF {
            scheduler-map SM-5G-SCHEDULER;
        }
    }
}
```

## junos/class-of-service/interfaces/ifl-exp-classifier-rewrite.conf

```
/*
 * Topic: Logical-interface EXP classifier and rewrite rule
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204 elan_ep-lan_evpn_elan/ma5_mx204 elan_evp-lan_evpn-elan_type-5/mse1_mx304 elan_evp-lan_evpn-elan_vlan-based/an1_mx204 elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 eline_epl_l2vpn/ma5_mx204 eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 eline_evpl_evpn_vpws_mh_e2e/an1_mx204 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 eline_evpl_evpn_vpws_sh_fabric/an4_acx710 eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304 eline_evpl_l2vpn_e2e/ma5_mx204 eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/ma5_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 3
 *   eaccess_l2ckt_lsw/ma5_mx204 3
 *   elan_ep-lan_evpn_elan/ma5_mx204 3
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 8
 *   elan_evp-lan_evpn-elan_vlan-based/an1_mx204 2
 *   elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 2
 *   eline_epl_l2vpn/ma5_mx204 3
 *   eline_evpl_evpn_vpws_mh_e2e/an1_mx204 2
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 2
 *   eline_evpl_evpn_vpws_sh_fabric/an4_acx710 2
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 8
 *   eline_evpl_floating_pw/mse1_mx304 8
 *   eline_evpl_floating_pw/mse2_mx304 6
 *   eline_evpl_l2vpn_e2e/ma5_mx204 3
 *   eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 3
 *   etree_evp-tree_evpn-etree/ma4_mx204 3
 *   etree_evp-tree_evpn-etree/ma5_mx204 3
 *   etree_evp-tree_evpn-etree/mse1_mx304 8
 *   etree_evp-tree_evpn-etree/mse2_mx304 6
 *   total 78
 * Pair with:
 *  - junos/cos/classifiers.conf
 *  - junos/cos/rewrite-rules.conf
 *
 * Peers with: n/a
 * Variables (example values from eaccess_evpn-vpws_lsw/ma5_mx204):
 *   $COS_INTF  e.g. et-0/0/1
 *   $UNIT      e.g. 0
 */
class-of-service {
    interfaces {
        $COS_INTF {
            unit $UNIT {
                classifiers {
                    exp CL-MPLS;
                }
                rewrite-rules {
                    exp RR-MPLS;
                }
            }
        }
    }
}
```

## junos/class-of-service/interfaces/ifl-ieee8021p-classifier-rewrite.conf

```
/*
 * Topic: IEEE 802.1p classifier and rewrite rule on a logical unit
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204 elan_ep-lan_evpn_elan/ma5_mx204 elan_evp-lan_evpn-elan_type-5/mse1_mx304 elan_evp-lan_evpn-elan_vlan-based/an1_mx204 elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 eline_epl_l2vpn/ma5_mx204 eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 eline_evpl_evpn_vpws_mh_e2e/an1_mx204 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 eline_evpl_evpn_vpws_sh_fabric/an4_acx710 eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304 eline_evpl_l2vpn_e2e/ma5_mx204 eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/ma5_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 2
 *   eaccess_l2ckt_lsw/ma5_mx204 2
 *   elan_ep-lan_evpn_elan/ma5_mx204 1
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   elan_evp-lan_evpn-elan_vlan-based/an1_mx204 1
 *   elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 1
 *   eline_epl_l2vpn/ma5_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an1_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 1
 *   eline_evpl_evpn_vpws_sh_fabric/an4_acx710 2
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 2
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   eline_evpl_l2vpn_e2e/ma5_mx204 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/ma4_mx204 1
 *   etree_evp-tree_evpn-etree/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/mse1_mx304 1
 *   etree_evp-tree_evpn-etree/mse2_mx304 1
 *   total 23
 * Pair with:
 *  - junos/cos/classifiers.conf
 *  - junos/cos/rewrite-rules.conf
 *
 * Peers with: n/a
 * Variables (example values from eaccess_evpn-vpws_lsw/ma5_mx204):
 *   $COS_INTF  e.g. et-0/0/2
 *   $UNIT      e.g. 4082
 */
class-of-service {
    interfaces {
        $COS_INTF {
            unit $UNIT {
                classifiers {
                    ieee-802.1 CL-8021P;
                }
                rewrite-rules {
                    ieee-802.1 RR-8021P;
                }
            }
        }
    }
}
```

## junos/class-of-service/scheduler-maps/sm-5g-scheduler.conf

```
/*
 * Topic: Scheduler map SM-5G-SCHEDULER binding the eight forwarding classes to their schedulers
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204 elan_ep-lan_evpn_elan/ma5_mx204 elan_evp-lan_evpn-elan_type-5/mse1_mx304 elan_evp-lan_evpn-elan_vlan-based/an1_mx204 elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 eline_epl_l2vpn/ma5_mx204 eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 eline_evpl_evpn_vpws_mh_e2e/an1_mx204 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 eline_evpl_evpn_vpws_sh_fabric/an4_acx710 eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304 eline_evpl_l2vpn_e2e/ma5_mx204 eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/ma5_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 1
 *   eaccess_l2ckt_lsw/ma5_mx204 1
 *   elan_ep-lan_evpn_elan/ma5_mx204 1
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   elan_evp-lan_evpn-elan_vlan-based/an1_mx204 1
 *   elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 1
 *   eline_epl_l2vpn/ma5_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an1_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 1
 *   eline_evpl_evpn_vpws_sh_fabric/an4_acx710 1
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 1
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   eline_evpl_l2vpn_e2e/ma5_mx204 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/ma4_mx204 1
 *   etree_evp-tree_evpn-etree/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/mse1_mx304 1
 *   etree_evp-tree_evpn-etree/mse2_mx304 1
 *   total 19
 * Pair with:
 *  - junos/class-of-service/forwarding-classes/fc-8class-model.conf
 *
 * Peers with: n/a
 * Variables: none
 */
class-of-service {
    scheduler-maps {
        SM-5G-SCHEDULER {
            forwarding-class FC-SIGNALING scheduler SC-SIGNALING;
            forwarding-class FC-LLQ scheduler SC-LLQ;
            forwarding-class FC-REALTIME scheduler SC-REALTIME;
            forwarding-class FC-HIGH scheduler SC-HIGH;
            forwarding-class FC-CONTROL scheduler SC-CONTROL;
            forwarding-class FC-MEDIUM scheduler SC-MEDIUM;
            forwarding-class FC-LOW scheduler SC-LOW;
            forwarding-class FC-BEST-EFFORT scheduler SC-BEST-EFFORT;
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `scheduler` (`SC-SIGNALING`, `SC-LLQ`, `SC-REALTIME`, `SC-HIGH`, `SC-CONTROL`, `SC-MEDIUM`, `SC-LOW`, `SC-BEST-EFFORT`): required, for each reference; one of `class-of-service/schedulers/schedulers-8class-acx5448-acx710`, `class-of-service/schedulers/schedulers-8class-an1-mx204`, `class-of-service/schedulers/schedulers-8class-mx`

## junos/class-of-service/schedulers/schedulers-8class-acx5448-acx710.conf

```
/*
 * Topic: Eight schedulers (SC-SIGNALING to SC-BEST-EFFORT) with transmit rates, buffer sizes and priorities, 4 shaping rates — ACX5448 and ACX710 variant
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 eline_evpl_evpn_vpws_sh_fabric/an4_acx710
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 1
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 1
 *   eline_evpl_evpn_vpws_sh_fabric/an4_acx710 1
 *   total 3
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
class-of-service {
    schedulers {
        SC-SIGNALING {
            shaping-rate percent 5;
            buffer-size percent 5;
            priority low;
        }
        SC-LLQ {
            shaping-rate percent 40;
            buffer-size percent 10;
            priority strict-high;
        }
        SC-REALTIME {
            shaping-rate percent 30;
            buffer-size percent 20;
            priority low;
        }
        SC-HIGH {
            transmit-rate percent 40;
            buffer-size percent 30;
            priority low;
        }
        SC-CONTROL {
            shaping-rate percent 5;
            buffer-size percent 5;
            priority low;
        }
        SC-MEDIUM {
            transmit-rate percent 30;
            buffer-size percent 20;
            priority low;
        }
        SC-LOW {
            transmit-rate percent 20;
            buffer-size percent 10;
            priority low;
        }
        SC-BEST-EFFORT {
            transmit-rate {
                remainder;
            }
            buffer-size {
                remainder;
            }
            priority low;
        }
    }
}
```

## junos/class-of-service/schedulers/schedulers-8class-an1-mx204.conf

```
/*
 * Topic: Eight schedulers (SC-SIGNALING to SC-BEST-EFFORT) with transmit rates, buffer sizes and priorities, 4 shaping rates — MX204 access node variant
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_vlan-based/an1_mx204 eline_evpl_evpn_vpws_mh_e2e/an1_mx204
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_vlan-based/an1_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an1_mx204 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
class-of-service {
    schedulers {
        SC-SIGNALING {
            shaping-rate percent 5;
            buffer-size percent 5;
            priority high;
        }
        SC-LLQ {
            shaping-rate percent 40;
            buffer-size percent 10;
            priority strict-high;
        }
        SC-REALTIME {
            shaping-rate percent 30;
            buffer-size percent 20;
            priority medium-high;
        }
        SC-HIGH {
            transmit-rate percent 40;
            buffer-size percent 20;
            priority low;
        }
        SC-CONTROL {
            shaping-rate percent 5;
            buffer-size percent 5;
            priority high;
        }
        SC-MEDIUM {
            transmit-rate percent 30;
            buffer-size percent 10;
            priority low;
        }
        SC-LOW {
            transmit-rate percent 20;
            buffer-size percent 10;
            priority low;
        }
        SC-BEST-EFFORT {
            transmit-rate {
                remainder;
            }
            buffer-size {
                remainder;
            }
            priority low;
        }
    }
}
```

## junos/class-of-service/schedulers/schedulers-8class-mx.conf

```
/*
 * Topic: Eight schedulers (SC-SIGNALING to SC-BEST-EFFORT) with transmit rates, buffer sizes and priorities, 1 shaping rates — MX304 and MX204 metro access variant
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204 elan_ep-lan_evpn_elan/ma5_mx204 elan_evp-lan_evpn-elan_type-5/mse1_mx304 eline_epl_l2vpn/ma5_mx204 eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304 eline_evpl_l2vpn_e2e/ma5_mx204 eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/ma5_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 1
 *   eaccess_l2ckt_lsw/ma5_mx204 1
 *   elan_ep-lan_evpn_elan/ma5_mx204 1
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   eline_epl_l2vpn/ma5_mx204 1
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 1
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   eline_evpl_l2vpn_e2e/ma5_mx204 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/ma4_mx204 1
 *   etree_evp-tree_evpn-etree/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/mse1_mx304 1
 *   etree_evp-tree_evpn-etree/mse2_mx304 1
 *   total 14
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
class-of-service {
    schedulers {
        SC-SIGNALING {
            transmit-rate percent 5;
            buffer-size percent 5;
            priority high;
        }
        SC-LLQ {
            shaping-rate percent 40;
            buffer-size percent 10;
            priority strict-high;
        }
        SC-REALTIME {
            transmit-rate percent 15;
            buffer-size percent 20;
            priority medium-high;
        }
        SC-HIGH {
            transmit-rate percent 10;
            buffer-size percent 20;
            priority high;
        }
        SC-CONTROL {
            transmit-rate percent 5;
            buffer-size percent 5;
            priority high;
        }
        SC-MEDIUM {
            transmit-rate percent 10;
            buffer-size percent 10;
            priority low;
        }
        SC-LOW {
            transmit-rate percent 10;
            buffer-size percent 10;
            priority low;
        }
        SC-BEST-EFFORT {
            transmit-rate {
                remainder;
            }
            buffer-size {
                remainder;
            }
            priority low;
        }
    }
}
```

## junos/cos/classifiers.conf

```
/*
 * Topic: Eight-class DSCP, DSCP IPv6 and EXP classifiers (each importing the default classifier) and an IEEE 802.1p classifier
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204 elan_ep-lan_evpn_elan/ma5_mx204 elan_evp-lan_evpn-elan_type-5/mse1_mx304 elan_evp-lan_evpn-elan_vlan-based/an1_mx204 elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 eline_epl_l2vpn/ma5_mx204 eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 eline_evpl_evpn_vpws_mh_e2e/an1_mx204 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 eline_evpl_evpn_vpws_sh_fabric/an4_acx710 eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304 eline_evpl_l2vpn_e2e/ma5_mx204 eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/ma5_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 1
 *   eaccess_l2ckt_lsw/ma5_mx204 1
 *   elan_ep-lan_evpn_elan/ma5_mx204 1
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   elan_evp-lan_evpn-elan_vlan-based/an1_mx204 1
 *   elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 1
 *   eline_epl_l2vpn/ma5_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an1_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 1
 *   eline_evpl_evpn_vpws_sh_fabric/an4_acx710 1
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 1
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   eline_evpl_l2vpn_e2e/ma5_mx204 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/ma4_mx204 1
 *   etree_evp-tree_evpn-etree/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/mse1_mx304 1
 *   etree_evp-tree_evpn-etree/mse2_mx304 1
 *   total 19
 * Pair with:
 *  - junos/class-of-service/forwarding-classes/fc-8class-model.conf
 *
 * Peers with: n/a
 * Variables: none
 */
class-of-service {
    classifiers {
        dscp CL-DSCP {
            import default;
            forwarding-class FC-SIGNALING {
                loss-priority low code-points cs6;
                loss-priority high code-points cs5;
            }
            forwarding-class FC-LLQ {
                loss-priority low code-points [ cs4 af41 ];
                loss-priority medium-high code-points af42;
                loss-priority high code-points af43;
            }
            forwarding-class FC-REALTIME {
                loss-priority low code-points ef;
            }
            forwarding-class FC-HIGH {
                loss-priority low code-points [ cs3 af31 ];
                loss-priority medium-high code-points af32;
                loss-priority high code-points af33;
            }
            forwarding-class FC-CONTROL {
                loss-priority low code-points cs7;
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-points [ cs2 af21 ];
                loss-priority medium-high code-points af22;
                loss-priority high code-points af23;
            }
            forwarding-class FC-LOW {
                loss-priority low code-points [ cs1 af11 ];
                loss-priority medium-high code-points af12;
                loss-priority high code-points af13;
            }
            forwarding-class FC-BEST-EFFORT {
                loss-priority high code-points be;
            }
        }
        dscp-ipv6 CL-DSCP-IPV6 {
            import default;
            forwarding-class FC-SIGNALING {
                loss-priority low code-points cs6;
                loss-priority high code-points cs5;
            }
            forwarding-class FC-LLQ {
                loss-priority low code-points [ cs4 af41 ];
                loss-priority medium-high code-points af42;
                loss-priority high code-points af43;
            }
            forwarding-class FC-REALTIME {
                loss-priority low code-points ef;
            }
            forwarding-class FC-HIGH {
                loss-priority low code-points [ cs3 af31 ];
                loss-priority medium-high code-points af32;
                loss-priority high code-points af33;
            }
            forwarding-class FC-CONTROL {
                loss-priority low code-points cs7;
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-points [ cs2 af21 ];
                loss-priority medium-high code-points af22;
                loss-priority high code-points af23;
            }
            forwarding-class FC-LOW {
                loss-priority low code-points [ cs1 af11 ];
                loss-priority medium-high code-points af12;
                loss-priority high code-points af13;
            }
            forwarding-class FC-BEST-EFFORT {
                loss-priority high code-points be;
            }
        }
        exp CL-MPLS {
            import default;
            forwarding-class FC-SIGNALING {
                loss-priority low code-points 110;
            }
            forwarding-class FC-LLQ {
                loss-priority low code-points 100;
            }
            forwarding-class FC-REALTIME {
                loss-priority low code-points 101;
            }
            forwarding-class FC-HIGH {
                loss-priority low code-points 011;
            }
            forwarding-class FC-CONTROL {
                loss-priority low code-points 111;
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-points 010;
            }
            forwarding-class FC-LOW {
                loss-priority low code-points 001;
            }
            forwarding-class FC-BEST-EFFORT {
                loss-priority low code-points 000;
            }
        }
        ieee-802.1 CL-8021P {
            forwarding-class FC-HIGH {
                loss-priority low code-points [ 101 100 ];
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-points [ 011 010 ];
            }
            forwarding-class FC-LOW {
                loss-priority low code-points [ 001 000 ];
            }
        }
    }
}
```

## junos/cos/rewrite-rules.conf

```
/*
 * Topic: Eight-class DSCP, DSCP IPv6, EXP and IEEE 802.1p rewrite rules
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204 elan_ep-lan_evpn_elan/ma5_mx204 elan_evp-lan_evpn-elan_type-5/mse1_mx304 elan_evp-lan_evpn-elan_vlan-based/an1_mx204 elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 eline_epl_l2vpn/ma5_mx204 eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 eline_evpl_evpn_vpws_mh_e2e/an1_mx204 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 eline_evpl_evpn_vpws_sh_fabric/an4_acx710 eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304 eline_evpl_l2vpn_e2e/ma5_mx204 eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/ma5_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 1
 *   eaccess_l2ckt_lsw/ma5_mx204 1
 *   elan_ep-lan_evpn_elan/ma5_mx204 1
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   elan_evp-lan_evpn-elan_vlan-based/an1_mx204 1
 *   elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 1
 *   eline_epl_l2vpn/ma5_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an1_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 1
 *   eline_evpl_evpn_vpws_sh_fabric/an4_acx710 1
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 1
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   eline_evpl_l2vpn_e2e/ma5_mx204 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/ma4_mx204 1
 *   etree_evp-tree_evpn-etree/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/mse1_mx304 1
 *   etree_evp-tree_evpn-etree/mse2_mx304 1
 *   total 19
 * Pair with:
 *  - junos/class-of-service/forwarding-classes/fc-8class-model.conf
 *
 * Peers with: n/a
 * Variables: none
 */
class-of-service {
    rewrite-rules {
        dscp RR-DSCP {
            forwarding-class FC-SIGNALING {
                loss-priority low code-point cs6;
                loss-priority high code-point cs5;
            }
            forwarding-class FC-LLQ {
                loss-priority low code-point af41;
                loss-priority medium-high code-point af42;
                loss-priority high code-point af43;
            }
            forwarding-class FC-REALTIME {
                loss-priority low code-point ef;
                loss-priority high code-point ef;
            }
            forwarding-class FC-HIGH {
                loss-priority low code-point af31;
                loss-priority medium-high code-point af32;
                loss-priority high code-point af33;
            }
            forwarding-class FC-CONTROL {
                loss-priority low code-point cs7;
                loss-priority high code-point cs7;
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-point af21;
                loss-priority medium-high code-point af22;
                loss-priority high code-point af23;
            }
            forwarding-class FC-LOW {
                loss-priority low code-point af11;
                loss-priority medium-high code-point af12;
                loss-priority high code-point af13;
            }
            forwarding-class FC-BEST-EFFORT {
                loss-priority low code-point be;
                loss-priority high code-point be;
            }
        }
        dscp-ipv6 RR-DSCP-IPV6 {
            forwarding-class FC-SIGNALING {
                loss-priority low code-point cs6;
                loss-priority high code-point cs5;
            }
            forwarding-class FC-LLQ {
                loss-priority low code-point af41;
                loss-priority medium-high code-point af42;
                loss-priority high code-point af43;
            }
            forwarding-class FC-REALTIME {
                loss-priority low code-point ef;
                loss-priority high code-point ef;
            }
            forwarding-class FC-HIGH {
                loss-priority low code-point af31;
                loss-priority medium-high code-point af32;
                loss-priority high code-point af33;
            }
            forwarding-class FC-CONTROL {
                loss-priority low code-point cs7;
                loss-priority high code-point cs7;
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-point af21;
                loss-priority medium-high code-point af22;
                loss-priority high code-point af23;
            }
            forwarding-class FC-LOW {
                loss-priority low code-point af11;
                loss-priority medium-high code-point af12;
                loss-priority high code-point af13;
            }
            forwarding-class FC-BEST-EFFORT {
                loss-priority low code-point be;
                loss-priority high code-point be;
            }
        }
        exp RR-MPLS {
            forwarding-class FC-SIGNALING {
                loss-priority low code-point 110;
                loss-priority high code-point 110;
            }
            forwarding-class FC-LLQ {
                loss-priority low code-point 100;
                loss-priority medium-high code-point 100;
                loss-priority high code-point 100;
            }
            forwarding-class FC-REALTIME {
                loss-priority low code-point 101;
                loss-priority high code-point 101;
            }
            forwarding-class FC-HIGH {
                loss-priority low code-point 011;
                loss-priority medium-high code-point 011;
                loss-priority high code-point 011;
            }
            forwarding-class FC-CONTROL {
                loss-priority low code-point 111;
                loss-priority high code-point 111;
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-point 010;
                loss-priority medium-high code-point 010;
                loss-priority high code-point 010;
            }
            forwarding-class FC-LOW {
                loss-priority low code-point 001;
                loss-priority medium-high code-point 001;
                loss-priority high code-point 001;
            }
            forwarding-class FC-BEST-EFFORT {
                loss-priority low code-point 000;
                loss-priority high code-point 000;
            }
        }
        ieee-802.1 RR-8021P {
            forwarding-class FC-HIGH {
                loss-priority low code-point 100;
            }
            forwarding-class FC-MEDIUM {
                loss-priority low code-point 010;
            }
            forwarding-class FC-LOW {
                loss-priority low code-point 000;
            }
        }
    }
}
```

## junos/firewall/filter-bridge-f-elan-evpn-pcp-discard-color-blind-default-high.conf

```
/*
 * Topic: Bridge filter f_elan-evpn: PCP discard, per-PCP three-color policing (color-blind), default to the high policer
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_type-5/mse1_mx304 elan_evp-lan_evpn-elan_vlan-based/an1_mx204 eline_evpl_evpn_vpws_mh_e2e/an1_mx204
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   elan_evp-lan_evpn-elan_vlan-based/an1_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an1_mx204 1
 *   total 3
 * Pair with:
 *  - junos/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf
 *  - junos/firewall/three-color-policer-low-color-blind-cbs-1500-pbs-35k.conf
 *  - junos/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family bridge {
        filter f_elan-evpn {
            interface-specific;
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    count discard_pcp6_7;
                    discard;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count high_class;
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count class_medium;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count class_low;
                }
            }
            term default {
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count default;
                }
            }
        }
    }
}
```

## junos/firewall/filter-bridge-f-port-based-fam-bridge-l2cp-pcp-discard-color-blind-default-high.conf

```
/*
 * Topic: Bridge filter f_port_based_fam_bridge: L2CP discard, PCP discard, per-PCP three-color policing (color-blind), default to the high policer
 * Seen on:
 *   Junos: elan_ep-lan_evpn_elan/ma5_mx204
 *   EVO: (none)
 * Count:
 *   elan_ep-lan_evpn_elan/ma5_mx204 1
 *   total 1
 * Pair with:
 *  - junos/firewall/three-color-policer-high-color-aware-cbs-35k-pbs-35125.conf
 *  - junos/firewall/three-color-policer-low-color-aware-cbs-1500-pbs-35k.conf
 *  - junos/firewall/three-color-policer-medium-color-aware-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family bridge {
        filter f_port_based_fam_bridge {
            interface-specific;
            term discard-l2cp {
                from {
                    destination-mac-address {
                        01:80:c2:00:00:07/48;
                        01:80:c2:00:00:0e/48;
                        01:80:c2:00:00:20/48;
                        01:80:c2:00:00:21/48;
                        01:80:c2:00:00:22/48;
                        01:80:c2:00:00:23/48;
                        01:80:c2:00:00:2a/48;
                        01:80:c2:00:00:2d/48;
                        01:80:c2:00:00:2e/48;
                        01:80:c2:00:00:2f/48;
                        01:80:c2:00:00:2b/48;
                        01:80:c2:00:00:24/48;
                        01:80:c2:00:00:25/48;
                        01:80:c2:00:00:26/48;
                        01:80:c2:00:00:27/48;
                        01:80:c2:00:00:28/48;
                        01:80:c2:00:00:29/48;
                        01:80:c2:00:00:2c/48;
                    }
                }
                then {
                    count l2cp_discard;
                    discard;
                }
            }
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    count discard_pcp6_7;
                    discard;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count high_class;
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count class_medium;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count class_low;
                }
            }
            term default {
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count default;
                }
            }
        }
    }
}
```

## junos/firewall/filter-bridge-f-vlan-based-fam-bridge-1-pcp-discard-color-blind-default-high.conf

```
/*
 * Topic: Bridge filter f_vlan_based_fam_bridge_1: PCP discard, per-PCP three-color policing (color-blind), default to the high policer
 * Seen on:
 *   Junos: eline_evpl_vpls_fapm_ring_p2p/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 1
 *   total 1
 * Pair with:
 *  - junos/firewall/three-color-policer-high-color-aware-cbs-35k-pbs-35125.conf
 *  - junos/firewall/three-color-policer-low-color-aware-cbs-1500-pbs-35k.conf
 *  - junos/firewall/three-color-policer-medium-color-aware-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family bridge {
        filter f_vlan_based_fam_bridge_1 {
            interface-specific;
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    count discard_pcp6_7;
                    discard;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count high_class;
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count class_medium;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count class_low;
                }
            }
            term default {
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count default;
                }
            }
        }
    }
}
```

## junos/firewall/filter-bridge-f-vlan-based-fam-bridge-pcp-discard-color-aware.conf

```
/*
 * Topic: Bridge filter f-vlan_based_fam_bridge: PCP discard, per-PCP three-color policing (color-aware)
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 1
 *   eaccess_l2ckt_lsw/ma5_mx204 1
 *   total 2
 * Pair with:
 *  - junos/firewall/three-color-policer-high-color-aware-cbs-35k-pbs-35125.conf
 *  - junos/firewall/three-color-policer-low-color-aware-cbs-1500-pbs-35k.conf
 *  - junos/firewall/three-color-policer-medium-color-aware-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family bridge {
        filter f-vlan_based_fam_bridge {
            interface-specific;
            term high_class_discard {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    count pcp_6_7;
                    discard;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority 4;
                }
                then {
                    count high_pcp4;
                    loss-priority high;
                    next term;
                }
            }
            term color-envelop {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count color-envelop;
                }
            }
            term medium_class-3 {
                from {
                    learn-vlan-1p-priority 3;
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count med-3;
                    accept;
                }
            }
            term medium_class-2 {
                from {
                    learn-vlan-1p-priority 2;
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count med-2;
                    next term;
                }
            }
            term CF0-yellow {
                from {
                    loss-priority medium-high;
                    learn-vlan-1p-priority 2;
                }
                then {
                    count CFO-yellow;
                    discard;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count low_class;
                }
            }
            term deault {
                then count default_traffic;
            }
        }
    }
}
```

## junos/firewall/filter-bridge-f-vlan-based-fam-bridge-pcp-discard-color-blind-default-high.conf

```
/*
 * Topic: Bridge filter f_vlan_based_fam_bridge: PCP discard, per-PCP three-color policing (color-blind), default to the high policer
 * Seen on:
 *   Junos: eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304 etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/ma5_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   etree_evp-tree_evpn-etree/ma4_mx204 1
 *   etree_evp-tree_evpn-etree/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/mse1_mx304 1
 *   etree_evp-tree_evpn-etree/mse2_mx304 1
 *   total 6
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family bridge {
        filter f_vlan_based_fam_bridge {
            interface-specific;
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    count discard_pcp6_7;
                    discard;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count high_class;
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count class_medium;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count class_low;
                }
            }
            term default {
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count default;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `three-color-policer` (`high_policer`, `medium_policer`, `low_policer`): required, for each reference; one of `firewall/three-color-policer-high-color-aware-cbs-35k-pbs-35125`, `firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125`, `firewall/three-color-policer-low-color-aware-cbs-1500-pbs-35k`, `firewall/three-color-policer-low-color-blind-cbs-1500-pbs-35k`, `firewall/three-color-policer-medium-color-aware-cbs-35k-pbs-70k`, `firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k`

## junos/firewall/filter-ccc-f-eline-evpn-vpws-pcp-discard-color-blind-default-high.conf

```
/*
 * Topic: CCC filter f_eline-evpn-vpws: PCP discard, per-PCP three-color policing (color-blind), default to the high policer
 * Seen on:
 *   Junos: eline_evpl_evpn_vpws_mh_e2e/an1_mx204 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448
 *   EVO: (none)
 * Count:
 *   eline_evpl_evpn_vpws_mh_e2e/an1_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ccc {
        filter f_eline-evpn-vpws {
            interface-specific;
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    count discard_pcp6_7;
                    discard;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count high_class;
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count class_medium;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count class_low;
                }
            }
            term default {
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count default;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `three-color-policer` (`high_policer`, `medium_policer`, `low_policer`): required, for each reference; one of `firewall/three-color-policer-high-color-blind-cbs-10k-pbs-10125`, `firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125`, `firewall/three-color-policer-low-color-blind-cbs-125-pbs-20k`, `firewall/three-color-policer-low-color-blind-cbs-1500-pbs-35k`, `firewall/three-color-policer-medium-color-blind-cbs-10k-pbs-20k`, `firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k`

## junos/firewall/filter-ccc-f-port-based-fam-ccc-l2cp-pcp-discard-color-blind-default-low.conf

```
/*
 * Topic: CCC filter f_port_based_fam_ccc: L2CP discard, PCP discard, per-PCP three-color policing (color-blind), default to the low policer
 * Seen on:
 *   Junos: eline_epl_l2vpn/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eline_epl_l2vpn/ma5_mx204 1
 *   total 1
 * Pair with:
 *  - junos/firewall/three-color-policer-high-color-aware-cbs-35k-pbs-35125.conf
 *  - junos/firewall/three-color-policer-low-color-aware-cbs-1500-pbs-35k.conf
 *  - junos/firewall/three-color-policer-medium-color-aware-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ccc {
        filter f_port_based_fam_ccc {
            interface-specific;
            term discard-l2cp {
                from {
                    destination-mac-address {
                        01:80:c2:00:00:07/48;
                        01:80:c2:00:00:0e/48;
                        01:80:c2:00:00:20/48;
                        01:80:c2:00:00:21/48;
                        01:80:c2:00:00:22/48;
                        01:80:c2:00:00:23/48;
                        01:80:c2:00:00:2a/48;
                        01:80:c2:00:00:2d/48;
                        01:80:c2:00:00:2e/48;
                        01:80:c2:00:00:2f/48;
                        01:80:c2:00:00:2b/48;
                        01:80:c2:00:00:24/48;
                        01:80:c2:00:00:25/48;
                        01:80:c2:00:00:26/48;
                        01:80:c2:00:00:27/48;
                        01:80:c2:00:00:28/48;
                        01:80:c2:00:00:29/48;
                        01:80:c2:00:00:2c/48;
                    }
                }
                then {
                    count l2cp_discard;
                    discard;
                }
            }
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    count discard_pcp6_7;
                    discard;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count high_class;
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count class_medium;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count class_low;
                }
            }
            term default {
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count default;
                }
            }
        }
    }
}
```

## junos/firewall/filter-ccc-f-vlan-based-fam-bridge-pcp-discard-color-blind-default-high.conf

```
/*
 * Topic: CCC filter f_vlan_based_fam_bridge: PCP discard, per-PCP three-color policing (color-blind), default to the high policer
 * Seen on:
 *   Junos: eline_evpl_evpn-fxc_unaware_sh/mse1_mx304
 *   EVO: (none)
 * Count:
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 1
 *   total 1
 * Pair with:
 *  - junos/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf
 *  - junos/firewall/three-color-policer-low-color-blind-cbs-1500-pbs-35k.conf
 *  - junos/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ccc {
        filter f_vlan_based_fam_bridge {
            interface-specific;
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    count discard_pcp6_7;
                    discard;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count high_class;
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count class_medium;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count class_low;
                }
            }
            term default {
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count default;
                }
            }
        }
    }
}
```

## junos/firewall/filter-ccc-f-vlan-based-fam-ccc-color-blind-default-low.conf

```
/*
 * Topic: CCC filter f_vlan-based_fam_ccc: per-PCP three-color policing (color-blind), default to the low policer
 * Seen on:
 *   Junos: eline_evpl_l2vpn_e2e/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eline_evpl_l2vpn_e2e/ma5_mx204 1
 *   total 1
 * Pair with:
 *  - junos/firewall/three-color-policer-high-color-aware-cbs-35k-pbs-35125.conf
 *  - junos/firewall/three-color-policer-low-color-aware-cbs-1500-pbs-35k.conf
 *  - junos/firewall/three-color-policer-medium-color-aware-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ccc {
        filter f_vlan-based_fam_ccc {
            interface-specific;
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count high_class;
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count class_medium;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count class_low;
                }
            }
            term default {
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count default;
                }
            }
        }
    }
}
```

## junos/firewall/filter-ccc-f-vlan-based-fam-ccc-pcp-discard-color-blind-default-high.conf

```
/*
 * Topic: CCC filter f_vlan-based_fam_ccc: PCP discard, per-PCP three-color policing (color-blind), default to the high policer
 * Seen on:
 *   Junos: eline_evpl_evpn_vpws_sh_fabric/an4_acx710
 *   EVO: (none)
 * Count:
 *   eline_evpl_evpn_vpws_sh_fabric/an4_acx710 1
 *   total 1
 * Pair with:
 *  - junos/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf
 *  - junos/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf
 *  - junos/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ccc {
        filter f_vlan-based_fam_ccc {
            interface-specific;
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    count discard_pcp6_7;
                    discard;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count high_class;
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    three-color-policer {
                        two-rate medium_policer;
                    }
                    count class_medium;
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    three-color-policer {
                        two-rate low_policer;
                    }
                    count class_low;
                }
            }
            term default {
                then {
                    three-color-policer {
                        two-rate high_policer;
                    }
                    count default;
                }
            }
        }
    }
}
```

## junos/firewall/filter-eswitch-f-elan-evpn-pcp-discard-color-blind-default-high.conf

```
/*
 * Topic: Ethernet-switching filter f_elan-evpn: PCP discard, per-PCP three-color policing (color-blind), default to the high policer
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 1
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 1
 *   total 2
 * Pair with:
 *  - junos/firewall/three-color-policer-high-color-blind-cbs-10k-pbs-10125.conf
 *  - junos/firewall/three-color-policer-low-color-blind-cbs-125-pbs-20k.conf
 *  - junos/firewall/three-color-policer-medium-color-blind-cbs-10k-pbs-20k.conf
 *
 * Peers with: n/a
 * Variables: none
 */
firewall {
    family ethernet-switching {
        filter f_elan-evpn {
            interface-specific;
            term discard_pcp {
                from {
                    learn-vlan-1p-priority [ 6 7 ];
                }
                then {
                    discard;
                    count discard_pcp6_7;
                }
            }
            term high_class {
                from {
                    learn-vlan-1p-priority [ 5 4 ];
                }
                then {
                    count high_class;
                    three-color-policer {
                        two-rate high_policer;
                    }
                }
            }
            term medium_class {
                from {
                    learn-vlan-1p-priority [ 3 2 ];
                }
                then {
                    count class_medium;
                    three-color-policer {
                        two-rate medium_policer;
                    }
                }
            }
            term low_class {
                from {
                    learn-vlan-1p-priority [ 0 1 ];
                }
                then {
                    count class_low;
                    three-color-policer {
                        two-rate low_policer;
                    }
                }
            }
            term default {
                then {
                    count default;
                    three-color-policer {
                        two-rate high_policer;
                    }
                }
            }
        }
    }
}
```

## junos/firewall/three-color-policer-high-color-aware-cbs-35k-pbs-35125.conf

```
/*
 * Topic: Two-rate three-color policer high_policer (color-aware, CIR 3500000000, CBS 35k, PIR 3500000000, PBS 35125); discards high loss priority
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204 elan_ep-lan_evpn_elan/ma5_mx204 eline_epl_l2vpn/ma5_mx204 eline_evpl_l2vpn_e2e/ma5_mx204 eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 etree_evp-tree_evpn-etree/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 1
 *   eaccess_l2ckt_lsw/ma5_mx204 1
 *   elan_ep-lan_evpn_elan/ma5_mx204 1
 *   eline_epl_l2vpn/ma5_mx204 1
 *   eline_evpl_l2vpn_e2e/ma5_mx204 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/ma5_mx204 1
 *   total 7
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
firewall {
    three-color-policer high_policer {
        action {
            loss-priority high then discard;
        }
        two-rate {
            color-aware;
            committed-information-rate 3500000000;
            committed-burst-size 35k;
            peak-information-rate 3500000000;
            peak-burst-size 35125;
        }
    }
}
```

## junos/firewall/three-color-policer-high-color-blind-cbs-10k-pbs-10125.conf

```
/*
 * Topic: Two-rate three-color policer high_policer (color-blind, CIR 3500000000, CBS 10k, PIR 3500000000, PBS 10125); discards high loss priority
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 1
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
firewall {
    three-color-policer high_policer {
        action {
            loss-priority high then discard;
        }
        two-rate {
            color-blind;
            committed-information-rate 3500000000;
            committed-burst-size 10k;
            peak-information-rate 3500000000;
            peak-burst-size 10125;
        }
    }
}
```

## junos/firewall/three-color-policer-high-color-blind-cbs-35k-pbs-35125.conf

```
/*
 * Topic: Two-rate three-color policer high_policer (color-blind, CIR 3500000000, CBS 35k, PIR 3500000000, PBS 35125); discards high loss priority
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_type-5/mse1_mx304 elan_evp-lan_evpn-elan_vlan-based/an1_mx204 eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 eline_evpl_evpn_vpws_mh_e2e/an1_mx204 eline_evpl_evpn_vpws_sh_fabric/an4_acx710 eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304 etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   elan_evp-lan_evpn-elan_vlan-based/an1_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an1_mx204 1
 *   eline_evpl_evpn_vpws_sh_fabric/an4_acx710 1
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 1
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   etree_evp-tree_evpn-etree/ma4_mx204 1
 *   etree_evp-tree_evpn-etree/mse1_mx304 1
 *   etree_evp-tree_evpn-etree/mse2_mx304 1
 *   total 10
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
firewall {
    three-color-policer high_policer {
        action {
            loss-priority high then discard;
        }
        two-rate {
            color-blind;
            committed-information-rate 3500000000;
            committed-burst-size 35k;
            peak-information-rate 3500000000;
            peak-burst-size 35125;
        }
    }
}
```

## junos/firewall/three-color-policer-low-color-aware-cbs-1500-pbs-35k.conf

```
/*
 * Topic: Two-rate three-color policer low_policer (color-aware, CIR 22k, CBS 1500, PIR 3500000000, PBS 35k); discards high loss priority
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204 elan_ep-lan_evpn_elan/ma5_mx204 eline_epl_l2vpn/ma5_mx204 eline_evpl_l2vpn_e2e/ma5_mx204 eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 etree_evp-tree_evpn-etree/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 1
 *   eaccess_l2ckt_lsw/ma5_mx204 1
 *   elan_ep-lan_evpn_elan/ma5_mx204 1
 *   eline_epl_l2vpn/ma5_mx204 1
 *   eline_evpl_l2vpn_e2e/ma5_mx204 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/ma5_mx204 1
 *   total 7
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
firewall {
    three-color-policer low_policer {
        action {
            loss-priority high then discard;
        }
        two-rate {
            color-aware;
            committed-information-rate 22k;
            committed-burst-size 1500;
            peak-information-rate 3500000000;
            peak-burst-size 35k;
        }
    }
}
```

## junos/firewall/three-color-policer-low-color-blind-cbs-125-pbs-20k.conf

```
/*
 * Topic: Two-rate three-color policer low_policer (color-blind, CIR 22k, CBS 125, PIR 3500000000, PBS 20k); discards high loss priority
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 1
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
firewall {
    three-color-policer low_policer {
        action {
            loss-priority high then discard;
        }
        two-rate {
            color-blind;
            committed-information-rate 22k;
            committed-burst-size 125;
            peak-information-rate 3500000000;
            peak-burst-size 20k;
        }
    }
}
```

## junos/firewall/three-color-policer-low-color-blind-cbs-125-pbs-35k.conf

```
/*
 * Topic: Two-rate three-color policer low_policer (color-blind, CIR 22k, CBS 125, PIR 3500000000, PBS 35k); discards high loss priority
 * Seen on:
 *   Junos: eline_evpl_evpn_vpws_sh_fabric/an4_acx710
 *   EVO: (none)
 * Count:
 *   eline_evpl_evpn_vpws_sh_fabric/an4_acx710 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
firewall {
    three-color-policer low_policer {
        action {
            loss-priority high then discard;
        }
        two-rate {
            color-blind;
            committed-information-rate 22k;
            committed-burst-size 125;
            peak-information-rate 3500000000;
            peak-burst-size 35k;
        }
    }
}
```

## junos/firewall/three-color-policer-low-color-blind-cbs-1500-pbs-35k.conf

```
/*
 * Topic: Two-rate three-color policer low_policer (color-blind, CIR 22k, CBS 1500, PIR 3500000000, PBS 35k); discards high loss priority
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_type-5/mse1_mx304 elan_evp-lan_evpn-elan_vlan-based/an1_mx204 eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 eline_evpl_evpn_vpws_mh_e2e/an1_mx204 eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304 etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   elan_evp-lan_evpn-elan_vlan-based/an1_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an1_mx204 1
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 1
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   etree_evp-tree_evpn-etree/ma4_mx204 1
 *   etree_evp-tree_evpn-etree/mse1_mx304 1
 *   etree_evp-tree_evpn-etree/mse2_mx304 1
 *   total 9
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
firewall {
    three-color-policer low_policer {
        action {
            loss-priority high then discard;
        }
        two-rate {
            color-blind;
            committed-information-rate 22k;
            committed-burst-size 1500;
            peak-information-rate 3500000000;
            peak-burst-size 35k;
        }
    }
}
```

## junos/firewall/three-color-policer-medium-color-aware-cbs-35k-pbs-70k.conf

```
/*
 * Topic: Two-rate three-color policer medium_policer (color-aware, CIR 3500000000, CBS 35k, PIR 7g, PBS 70k); discards high loss priority
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204 elan_ep-lan_evpn_elan/ma5_mx204 eline_epl_l2vpn/ma5_mx204 eline_evpl_l2vpn_e2e/ma5_mx204 eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 etree_evp-tree_evpn-etree/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 1
 *   eaccess_l2ckt_lsw/ma5_mx204 1
 *   elan_ep-lan_evpn_elan/ma5_mx204 1
 *   eline_epl_l2vpn/ma5_mx204 1
 *   eline_evpl_l2vpn_e2e/ma5_mx204 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/ma5_mx204 1
 *   total 7
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
firewall {
    three-color-policer medium_policer {
        action {
            loss-priority high then discard;
        }
        two-rate {
            color-aware;
            committed-information-rate 3500000000;
            committed-burst-size 35k;
            peak-information-rate 7g;
            peak-burst-size 70k;
        }
    }
}
```

## junos/firewall/three-color-policer-medium-color-blind-cbs-10k-pbs-20k.conf

```
/*
 * Topic: Two-rate three-color policer medium_policer (color-blind, CIR 3500000000, CBS 10k, PIR 7g, PBS 20k); discards high loss priority
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 1
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
firewall {
    three-color-policer medium_policer {
        action {
            loss-priority high then discard;
        }
        two-rate {
            color-blind;
            committed-information-rate 3500000000;
            committed-burst-size 10k;
            peak-information-rate 7g;
            peak-burst-size 20k;
        }
    }
}
```

## junos/firewall/three-color-policer-medium-color-blind-cbs-35k-pbs-70k.conf

```
/*
 * Topic: Two-rate three-color policer medium_policer (color-blind, CIR 3500000000, CBS 35k, PIR 7g, PBS 70k); discards high loss priority
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_type-5/mse1_mx304 elan_evp-lan_evpn-elan_vlan-based/an1_mx204 eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 eline_evpl_evpn_vpws_mh_e2e/an1_mx204 eline_evpl_evpn_vpws_sh_fabric/an4_acx710 eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304 etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   elan_evp-lan_evpn-elan_vlan-based/an1_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an1_mx204 1
 *   eline_evpl_evpn_vpws_sh_fabric/an4_acx710 1
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 1
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   etree_evp-tree_evpn-etree/ma4_mx204 1
 *   etree_evp-tree_evpn-etree/mse1_mx304 1
 *   etree_evp-tree_evpn-etree/mse2_mx304 1
 *   total 10
 * Pair with: none
 * Peers with: n/a
 * Variables: none
 */
firewall {
    three-color-policer medium_policer {
        action {
            loss-priority high then discard;
        }
        two-rate {
            color-blind;
            committed-information-rate 3500000000;
            committed-burst-size 35k;
            peak-information-rate 7g;
            peak-burst-size 70k;
        }
    }
}
```

## junos/interfaces/ifd-ethernet-bridge-mtu-9192.conf

```
/*
 * Topic: Physical interface with Ethernet bridge encapsulation and MTU 9192
 * Seen on:
 *   Junos: elan_ep-lan_evpn_elan/ma5_mx204
 *   EVO: (none)
 * Count:
 *   elan_ep-lan_evpn_elan/ma5_mx204 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_ep-lan_evpn_elan/ma5_mx204):
 *   $IFD  e.g. xe-0/1/0
 */
interfaces {
    $IFD {
        mtu 9192;
        encapsulation ethernet-bridge;
    }
}
```

## junos/interfaces/ifd-ethernet-ccc.conf

```
/*
 * Topic: Physical interface with Ethernet CCC encapsulation
 * Seen on:
 *   Junos: eline_epl_l2vpn/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eline_epl_l2vpn/ma5_mx204 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eline_epl_l2vpn/ma5_mx204):
 *   $IFD  e.g. xe-0/1/0
 */
interfaces {
    $IFD {
        encapsulation ethernet-ccc;
    }
}
```

## junos/interfaces/ifd-flexible-ethernet.conf

```
/*
 * Topic: Flexible VLAN tagging with flexible Ethernet services
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_type-5/mse1_mx304 eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 eline_evpl_evpn_vpws_sh_fabric/an4_acx710 eline_evpl_l2vpn_e2e/ma5_mx204
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   eline_evpl_evpn_vpws_sh_fabric/an4_acx710 1
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 1
 *   eline_evpl_l2vpn_e2e/ma5_mx204 1
 *   total 4
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/mse1_mx304):
 *   $IFD  e.g. xe-0/0/13:2
 */
interfaces {
    $IFD {
        flexible-vlan-tagging;
        encapsulation flexible-ethernet-services;
    }
}
```

## junos/interfaces/ifd-flexible-vlan-tagging-flexible-ethernet-services-mtu-9102-gigether-options-tpid-8100-88a8.conf

```
/*
 * Topic: Physical interface with flexible VLAN tagging, flexible Ethernet services encapsulation, MTU 9102 and switch-profile TPIDs 0x8100 and 0x88a8 (gigether-options)
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 1
 *   eaccess_l2ckt_lsw/ma5_mx204 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eaccess_evpn-vpws_lsw/ma5_mx204):
 *   $IFD  e.g. xe-0/1/0
 */
interfaces {
    $IFD {
        flexible-vlan-tagging;
        mtu 9102;
        encapsulation flexible-ethernet-services;
        gigether-options {
            ethernet-switch-profile {
                tag-protocol-id [ 0x8100 0x88A8 ];
            }
        }
    }
}
```

## junos/interfaces/ifd-flexible-vlan-tagging-flexible-ethernet-services-mtu-9102.conf

```
/*
 * Topic: Physical interface with flexible VLAN tagging, flexible Ethernet services encapsulation and MTU 9102
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_type-5/mse1_mx304 eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304 etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/ma5_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 1
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   etree_evp-tree_evpn-etree/ma4_mx204 1
 *   etree_evp-tree_evpn-etree/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/mse1_mx304 1
 *   etree_evp-tree_evpn-etree/mse2_mx304 1
 *   total 8
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/mse1_mx304):
 *   $IFD  e.g. xe-0/1/0
 */
interfaces {
    $IFD {
        flexible-vlan-tagging;
        mtu 9102;
        encapsulation flexible-ethernet-services;
    }
}
```

## junos/interfaces/ifd-mtu-9102-gigether-options-tpid-8100-88a8.conf

```
/*
 * Topic: Physical interface with MTU 9102 and switch-profile TPIDs 0x8100 and 0x88a8 (gigether-options)
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 1
 *   eaccess_l2ckt_lsw/ma5_mx204 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eaccess_evpn-vpws_lsw/ma5_mx204):
 *   $IFD  e.g. et-0/0/2
 */
interfaces {
    $IFD {
        mtu 9102;
        gigether-options {
            ethernet-switch-profile {
                tag-protocol-id [ 0x8100 0x88A8 ];
            }
        }
    }
}
```

## junos/interfaces/ifd-ps-transport.conf

```
/*
 * Topic: Pseudowire-subscriber device with its anchor PIC and transport logical interface
 * Seen on:
 *   Junos: eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304
 *   EVO: (none)
 * Count:
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eline_evpl_floating_pw/mse1_mx304):
 *   $PS_INTF     e.g. ps22
 *   $ANCHOR_PIC  e.g. lt-0/0/0
 */
interfaces {
    $PS_INTF {
        anchor-point {
            $ANCHOR_PIC;
        }
        vlan-tagging;
        encapsulation flexible-ethernet-services;
        unit 0 {
            encapsulation ethernet-ccc;
        }
    }
}
```

Not included (not defined in the validated source):
- `tunnel-pic` `0/0` on eline_evpl_floating_pw/mse1_mx304
- `ps-device-capacity` `global` on eline_evpl_floating_pw/mse1_mx304
- `tunnel-pic` `0/0` on eline_evpl_floating_pw/mse2_mx304
- `ps-device-capacity` `global` on eline_evpl_floating_pw/mse2_mx304
Report: https://github.com/Juniper/jvd/issues/new?template=jvd-content.yml&title=Missing%20source%3A%20metro_as_a_service%2Fjunos%2Finterfaces%2Fifd-ps-transport

## junos/interfaces/ifd-vlan-tagging-flexible-ethernet-services.conf

```
/*
 * Topic: Physical interface with VLAN tagging and flexible Ethernet services encapsulation
 * Seen on:
 *   Junos: eline_evpl_vpls_fapm_ring_p2p/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eline_evpl_vpls_fapm_ring_p2p/ma5_mx204):
 *   $IFD  e.g. xe-0/1/0
 */
interfaces {
    $IFD {
        vlan-tagging;
        encapsulation flexible-ethernet-services;
    }
}
```

## junos/interfaces/ifl-irb-inet.conf

```
/*
 * Topic: IRB unit carrying a single IPv4 address
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_type-5/mse1_mx304
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/mse1_mx304):
 *   $UNIT      e.g. 4075
 *   $IRB_ADDR  e.g. 192.0.2.1/27
 */
interfaces {
    irb {
        unit $UNIT {
            family inet {
                address $IRB_ADDR;
            }
        }
    }
}
```

## junos/interfaces/ifl-unit-0-family-bridge-filter.conf

```
/*
 * Topic: Unit 0 with family bridge and an input filter
 * Seen on:
 *   Junos: elan_ep-lan_evpn_elan/ma5_mx204
 *   EVO: (none)
 * Count:
 *   elan_ep-lan_evpn_elan/ma5_mx204 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_ep-lan_evpn_elan/ma5_mx204):
 *   $IFD           e.g. xe-0/1/0
 *   $INPUT_FILTER  e.g. f_port_based_fam_bridge
 */
interfaces {
    $IFD {
        unit 0 {
            family bridge {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-ethernet-bridge-mtu-9192`
- `filter` (`$INPUT_FILTER`): required, for each reference; `firewall/filter-bridge-f-port-based-fam-bridge-l2cp-pcp-discard-color-blind-default-high`

## junos/interfaces/ifl-unit-0-family-ccc-filter.conf

```
/*
 * Topic: Unit 0 with family ccc and an input filter
 * Seen on:
 *   Junos: eline_epl_l2vpn/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eline_epl_l2vpn/ma5_mx204 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eline_epl_l2vpn/ma5_mx204):
 *   $IFD           e.g. xe-0/1/0
 *   $INPUT_FILTER  e.g. f_port_based_fam_ccc
 */
interfaces {
    $IFD {
        unit 0 {
            family ccc {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-ethernet-ccc`
- `filter` (`$INPUT_FILTER`): required, for each reference; `firewall/filter-ccc-f-port-based-fam-ccc-l2cp-pcp-discard-color-blind-default-low`

## junos/interfaces/ifl-vlan-bridge-esi.conf

```
/*
 * Topic: Bridged logical interface with EVPN ESI multihoming
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 1
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   total 3
 * Pair with: none
 * Variables (example values from elan_evp-lan_evpn-elan_vlan-based/an2_acx5448):
 *   $IFD   e.g. ae11
 *   $UNIT  e.g. 4011
 *   $VLAN  e.g. 4011
 *   $ESI   e.g. 00:70:11:40:11:11:11:00:00:64
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-bridge;
            vlan-id $VLAN;
            esi {
                $ESI;
                all-active;
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-ps-transport`
- `logical-interface`: when the router's configuration has it, for each reference; `interfaces/ifd-ps-transport`

Not included (not defined in the validated source):
- `tunnel-pic` `0/0` on eline_evpl_floating_pw/mse1_mx304
- `ps-device-capacity` `global` on eline_evpl_floating_pw/mse1_mx304
- `tunnel-pic` `0/0` on eline_evpl_floating_pw/mse2_mx304
- `ps-device-capacity` `global` on eline_evpl_floating_pw/mse2_mx304
Report: https://github.com/Juniper/jvd/issues/new?template=jvd-content.yml&title=Missing%20source%3A%20metro_as_a_service%2Fjunos%2Finterfaces%2Fifl-vlan-bridge-esi

## junos/interfaces/ifl-vlan-bridge-outer-tag-tpid-bridge-filter.conf

```
/*
 * Topic: VLAN bridge unit with an outer S-tag with TPID 0x88a8, family bridge and an input filter
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 1
 *   eaccess_l2ckt_lsw/ma5_mx204 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eaccess_evpn-vpws_lsw/ma5_mx204):
 *   $IFD           e.g. xe-0/1/0
 *   $UNIT          e.g. 4082
 *   $VLAN          e.g. 4082
 *   $INPUT_FILTER  e.g. f-vlan_based_fam_bridge
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-bridge;
            vlan-tags outer 0x88a8.$VLAN;
            family bridge {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-flexible-vlan-tagging-flexible-ethernet-services-mtu-9102-gigether-options-tpid-8100-88a8`
- `filter` (`$INPUT_FILTER`): required, for each reference; `firewall/filter-bridge-f-vlan-based-fam-bridge-pcp-discard-color-aware`

## junos/interfaces/ifl-vlan-bridge-outer-tag-tpid.conf

```
/*
 * Topic: Bridge attachment unit with an explicit 802.1ad outer tag
 * Seen on:
 *   Junos: eaccess_evpn-vpws_lsw/ma5_mx204 eaccess_l2ckt_lsw/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eaccess_evpn-vpws_lsw/ma5_mx204 1
 *   eaccess_l2ckt_lsw/ma5_mx204 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eaccess_evpn-vpws_lsw/ma5_mx204):
 *   $IFD   e.g. et-0/0/2
 *   $UNIT  e.g. 4082
 *   $VLAN  e.g. 4082
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-bridge;
            vlan-tags outer 0x88a8.$VLAN;
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-mtu-9102-gigether-options-tpid-8100-88a8`

## junos/interfaces/ifl-vlan-bridge-vlan-bridge-filter-etree-leaf.conf

```
/*
 * Topic: VLAN bridge unit with one VLAN ID, family bridge, an input filter and E-Tree leaf role
 * Seen on:
 *   Junos: etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/ma5_mx204
 *   EVO: (none)
 * Count:
 *   etree_evp-tree_evpn-etree/ma4_mx204 1
 *   etree_evp-tree_evpn-etree/ma5_mx204 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from etree_evp-tree_evpn-etree/ma4_mx204):
 *   $IFD           e.g. xe-0/1/5
 *   $UNIT          e.g. 4080
 *   $VLAN          e.g. 4080
 *   $INPUT_FILTER  e.g. f_vlan_based_fam_bridge
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-bridge;
            vlan-id $VLAN;
            family bridge {
                filter {
                    input $INPUT_FILTER;
                }
            }
            etree-ac-role leaf;
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-flexible-vlan-tagging-flexible-ethernet-services-mtu-9102`
- `filter` (`$INPUT_FILTER`): required, for each reference; `firewall/filter-bridge-f-vlan-based-fam-bridge-pcp-discard-color-blind-default-high`

## junos/interfaces/ifl-vlan-bridge-vlan-bridge-filter.conf

```
/*
 * Topic: VLAN bridge unit with one VLAN ID, family bridge and an input filter
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_type-5/mse1_mx304 eline_evpl_vpls_fapm_ring_p2p/ma5_mx204
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 1
 *   total 2
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/mse1_mx304):
 *   $IFD           e.g. xe-0/0/13:2
 *   $UNIT          e.g. 4075
 *   $VLAN          e.g. 4075
 *   $INPUT_FILTER  e.g. f_elan-evpn
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-bridge;
            vlan-id $VLAN;
            family bridge {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; one of `interfaces/ifd-flexible-ethernet`, `interfaces/ifd-vlan-tagging-flexible-ethernet-services`
- `filter` (`$INPUT_FILTER`): required, for each reference; one of `firewall/filter-bridge-f-elan-evpn-pcp-discard-color-blind-default-high`, `firewall/filter-bridge-f-vlan-based-fam-bridge-1-pcp-discard-color-blind-default-high`

## junos/interfaces/ifl-vlan-bridge-vlan-esi-all-active-bridge-filter.conf

```
/*
 * Topic: VLAN bridge unit with one VLAN ID, an all-active ESI, family bridge and an input filter
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_vlan-based/an1_mx204 eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_vlan-based/an1_mx204 1
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   total 3
 * Pair with: none
 * Variables (example values from elan_evp-lan_evpn-elan_vlan-based/an1_mx204):
 *   $IFD           e.g. ae11
 *   $UNIT          e.g. 4011
 *   $VLAN          e.g. 4011
 *   $ESI           e.g. 00:70:11:40:11:11:11:00:00:64
 *   $INPUT_FILTER  e.g. f_elan-evpn
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-bridge;
            vlan-id $VLAN;
            esi {
                $ESI;
                all-active;
            }
            family bridge {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `filter` (`$INPUT_FILTER`): required, for each reference; one of `firewall/filter-bridge-f-elan-evpn-pcp-discard-color-blind-default-high`, `firewall/filter-bridge-f-vlan-based-fam-bridge-pcp-discard-color-blind-default-high`

## junos/interfaces/ifl-vlan-ccc-vlan-filter.conf

```
/*
 * Topic: VLAN CCC unit with one VLAN ID, family ccc and an input filter
 * Seen on:
 *   Junos: eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 eline_evpl_l2vpn_e2e/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 2
 *   eline_evpl_l2vpn_e2e/ma5_mx204 1
 *   total 3
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eline_evpl_evpn-fxc_unaware_sh/mse1_mx304):
 *   $IFD           e.g. xe-0/0/13:2
 *   $UNIT          e.g. 4007
 *   $VLAN          e.g. 4007
 *   $INPUT_FILTER  e.g. f_vlan_based_fam_bridge
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-ccc;
            vlan-id $VLAN;
            family ccc {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-flexible-ethernet`
- `filter` (`$INPUT_FILTER`): required, for each reference; one of `firewall/filter-ccc-f-vlan-based-fam-bridge-pcp-discard-color-blind-default-high`, `firewall/filter-ccc-f-vlan-based-fam-ccc-color-blind-default-low`

## junos/interfaces/ifl-vlan-ccc-vlan-push-filter.conf

```
/*
 * Topic: VLAN CCC unit with one VLAN ID, input VLAN map push and output VLAN map pop, family ccc and an input filter
 * Seen on:
 *   Junos: eline_evpl_evpn_vpws_sh_fabric/an4_acx710
 *   EVO: (none)
 * Count:
 *   eline_evpl_evpn_vpws_sh_fabric/an4_acx710 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from eline_evpl_evpn_vpws_sh_fabric/an4_acx710):
 *   $IFD           e.g. xe-0/0/6
 *   $UNIT          e.g. 4010
 *   $VLAN          e.g. 4010
 *   $INPUT_VID     e.g. 4080
 *   $INPUT_FILTER  e.g. f_vlan-based_fam_ccc
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-ccc;
            vlan-id $VLAN;
            input-vlan-map {
                push;
                vlan-id $INPUT_VID;
            }
            output-vlan-map pop;
            family ccc {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `interface-parent`: when the router's configuration has it, all related; `interfaces/ifd-flexible-ethernet`
- `filter` (`$INPUT_FILTER`): required, for each reference; `firewall/filter-ccc-f-vlan-based-fam-ccc-pcp-discard-color-blind-default-high`

## junos/interfaces/vlan-bridge-esi-etree-root.conf

```
/*
 * Topic: VLAN bridge unit with one VLAN ID, an all-active ESI, family bridge, an input filter and E-Tree root role
 * Seen on:
 *   Junos: etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   etree_evp-tree_evpn-etree/mse1_mx304 1
 *   etree_evp-tree_evpn-etree/mse2_mx304 1
 *   total 2
 * Pair with: none
 * Variables (example values from etree_evp-tree_evpn-etree/mse1_mx304):
 *   $IFD           e.g. ae10
 *   $UNIT          e.g. 4080
 *   $VLAN          e.g. 4080
 *   $ESI           e.g. 00:10:11:11:40:80:01:62:00:01
 *   $INPUT_FILTER  e.g. f_vlan_based_fam_bridge
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-bridge;
            vlan-id $VLAN;
            esi {
                $ESI;
                all-active;
            }
            family bridge {
                filter {
                    input $INPUT_FILTER;
                }
            }
            etree-ac-role root;
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `filter` (`$INPUT_FILTER`): required, for each reference; `firewall/filter-bridge-f-vlan-based-fam-bridge-pcp-discard-color-blind-default-high`

## junos/interfaces/vlan-ccc-vlan-map-esi-1-unit.conf

```
/*
 * Topic: VLAN CCC unit with one VLAN ID, input VLAN map push and output VLAN map pop, an all-active ESI, family ccc and an input filter
 * Seen on:
 *   Junos: eline_evpl_evpn_vpws_mh_e2e/an1_mx204 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448
 *   EVO: (none)
 * Count:
 *   eline_evpl_evpn_vpws_mh_e2e/an1_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 1
 *   total 2
 * Pair with: none
 * Peers with:
 *   [eline_evpl_evpn_vpws_mh_e2e/an1_mx204] <-> [eline_evpl_evpn_vpws_mh_e2e/an2_acx5448]
 * Variables (example values from eline_evpl_evpn_vpws_mh_e2e/an1_mx204):
 *   $IFD           e.g. ae11
 *   $UNIT          e.g. 4009
 *   $VLAN          e.g. 4009
 *   $INPUT_VID     e.g. 4094
 *   $ESI           e.g. 00:10:11:49:30:11:01:00:00:00
 *   $INPUT_FILTER  e.g. f_eline-evpn-vpws
 */
interfaces {
    $IFD {
        unit $UNIT {
            encapsulation vlan-ccc;
            vlan-id $VLAN;
            input-vlan-map {
                push;
                vlan-id $INPUT_VID;
            }
            output-vlan-map pop;
            esi {
                $ESI;
                all-active;
            }
            family ccc {
                filter {
                    input $INPUT_FILTER;
                }
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `filter` (`$INPUT_FILTER`): required, for each reference; `firewall/filter-ccc-f-eline-evpn-vpws-pcp-discard-color-blind-default-high`

## junos/policy-options/community/cm-l3vpn.conf

```
/*
 * Topic: Per-service L3VPN route-target community
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_type-5/mse1_mx304
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/mse1_mx304):
 *   $L3VPN_ID  e.g. 4075
 *   $RT_AS     e.g. 61535
 *   $RT_ID     e.g. 13075
 */
policy-options {
    community METRO_L3VPN_${L3VPN_ID} members target:$RT_AS:$RT_ID;
}
```

## junos/policy-options/community/cm-service-rt.conf

```
/*
 * Topic: Per-service route-target community
 * Seen on:
 *   Junos: etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/ma5_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   etree_evp-tree_evpn-etree/ma4_mx204 1
 *   etree_evp-tree_evpn-etree/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/mse1_mx304 1
 *   etree_evp-tree_evpn-etree/mse2_mx304 1
 *   total 4
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from etree_evp-tree_evpn-etree/ma4_mx204):
 *   $INSTANCE_NAME  e.g. evpn_group_80_4080
 *   $RT_AS          e.g. 63536
 *   $RT_ID          e.g. 4080
 */
policy-options {
    community ${INSTANCE_NAME}_RT members target:$RT_AS:$RT_ID;
}
```

## junos/policy-options/policy-statement/ps-export-l2-color.conf

```
/*
 * Topic: Per-service L2 vrf-export policy — service RT plus transport-colour community
 * Seen on:
 *   Junos: etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/ma5_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   etree_evp-tree_evpn-etree/ma4_mx204 1
 *   etree_evp-tree_evpn-etree/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/mse1_mx304 1
 *   etree_evp-tree_evpn-etree/mse2_mx304 1
 *   total 4
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from etree_evp-tree_evpn-etree/ma4_mx204):
 *   $INSTANCE_NAME    e.g. evpn_group_80_4080
 *   $COLOR_COMMUNITY  e.g. map2gold
 */
policy-options {
    policy-statement $INSTANCE_NAME {
        term a {
            then {
                community add ${INSTANCE_NAME}_RT;
                community add $COLOR_COMMUNITY;
                accept;
            }
        }
        term b {
            then reject;
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `community` (`${INSTANCE_NAME}_RT`, `$COLOR_COMMUNITY`): required, for each reference; `policy-options/community/cm-service-rt`

Not included (not defined in the validated source):
- `community` `map2gold` on etree_evp-tree_evpn-etree/ma4_mx204
- `community` `map2gold` on etree_evp-tree_evpn-etree/ma5_mx204
- `community` `map2gold` on etree_evp-tree_evpn-etree/mse1_mx304
- `community` `map2gold` on etree_evp-tree_evpn-etree/mse2_mx304
Report: https://github.com/Juniper/jvd/issues/new?template=jvd-content.yml&title=Missing%20source%3A%20metro_as_a_service%2Fjunos%2Fpolicy-options%2Fpolicy-statement%2Fps-export-l2-color

## junos/policy-options/policy-statement/ps-import-l3vpn.conf

```
/*
 * Topic: L3VPN vrf-import policy — accept the per-VRF community only
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_type-5/mse1_mx304
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   total 1
 * Pair with: none
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/mse1_mx304):
 *   $IMPORT_POL     e.g. PS-METRO_L3VPN_4075-IMPORT
 *   $INSTANCE_NAME  e.g. METRO_L3VPN_4075
 */
policy-options {
    policy-statement $IMPORT_POL {
        term L3VPN-CUST {
            from community $INSTANCE_NAME;
            then accept;
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `community` (`$INSTANCE_NAME`): required, for each reference; `policy-options/community/cm-l3vpn`

## junos/policy-options/policy-statement/ps-l3vpn-export-tag-public-routes.conf

```
/*
 * Topic: L3VPN export policy: tag public routes (route filter orlonger) with the CM-L3VPN-PUB and METRO_L3VPN_4075 communities
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_type-5/mse1_mx304
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   total 1
 * Pair with: none
 *
 * Peers with: n/a
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/mse1_mx304):
 *   $EXPORT_POL  e.g. PS-METRO_L3VPN_4075-EXPORT
 *   $PREFIX      e.g. 192.0.2.1/24
 *   $L3VPN_ID    e.g. 4075
 */
policy-options {
    policy-statement $EXPORT_POL {
        term tag-public-routes {
            from {
                route-filter $PREFIX orlonger;
            }
            then {
                community add CM-L3VPN-PUB;
                community add METRO_L3VPN_${L3VPN_ID};
                accept;
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `community` (`CM-L3VPN-PUB`, `METRO_L3VPN_$L3VPN_ID`): required, for each reference; `policy-options/community/cm-l3vpn`

Not included (not defined in the validated source):
- `community` `CM-L3VPN-PUB` on elan_evp-lan_evpn-elan_type-5/mse1_mx304
Report: https://github.com/Juniper/jvd/issues/new?template=jvd-content.yml&title=Missing%20source%3A%20metro_as_a_service%2Fjunos%2Fpolicy-options%2Fpolicy-statement%2Fps-l3vpn-export-tag-public-routes

## junos/routing-instances/evpn-elan/ri-virtual-switch-bridge-domain-irb-default-gateway-do-not-advertise.conf

```
/*
 * Topic: EVPN virtual switch with one bridge domain and its IRB routing interface; default gateway not advertised, extended VLAN list, no control word
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_type-5/mse1_mx304
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   total 1
 * Pair with: none
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/mse1_mx304):
 *   $INSTANCE_NAME    e.g. evpn_group_60_4075
 *   $VLAN_BD          e.g. 4075
 *   $BD_NAME          e.g. BD_evpn_group_60_4075
 *   $AC_IFL           e.g. xe-0/0/13:2.4075
 *   $IRB_UNIT         e.g. 4075
 *   $LOOPBACK_V4      e.g. 10.0.0.10
 *   $RD_SUB_ASSIGNED  e.g. 14075
 *   $RT_AS            e.g. 61535
 *   $RT_ID            e.g. 14075
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type virtual-switch;
        protocols {
            evpn {
                encapsulation mpls;
                default-gateway do-not-advertise;
                extended-vlan-list $VLAN_BD;
                no-control-word;
            }
        }
        bridge-domains {
            $BD_NAME {
                vlan-id $VLAN_BD;
                interface $AC_IFL;
                routing-interface irb.$IRB_UNIT;
            }
        }
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-target target:$RT_AS:$RT_ID;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`, `irb.$IRB_UNIT`): required, for each reference; one of `interfaces/ifl-irb-inet`, `interfaces/ifl-vlan-bridge-vlan-bridge-filter`

## junos/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-unaware-2-interfaces.conf

```
/*
 * Topic: EVPN-VPWS flexible cross-connect, VLAN-unaware, one group with two interfaces and local/remote service IDs
 * Seen on:
 *   Junos: eline_evpl_evpn-fxc_unaware_sh/mse1_mx304
 *   EVO: (none)
 * Count:
 *   eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 1
 *   total 1
 * Pair with: none
 * Peers with:
 *   [eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l] <-> [eline_evpl_evpn-fxc_unaware_sh/mse1_mx304]
 * Variables (example values from eline_evpl_evpn-fxc_unaware_sh/mse1_mx304):
 *   $INSTANCE_NAME    e.g. evpn_group_4007
 *   $AC_IFL_1         e.g. xe-0/0/13:2.4007
 *   $AC_IFL_2         e.g. xe-0/0/13:2.4008
 *   $SVC_ID_LOCAL     e.g. 2
 *   $SVC_ID_REMOTE    e.g. 1
 *   $LOOPBACK_V4      e.g. 10.0.0.10
 *   $RD_SUB_ASSIGNED  e.g. 40001
 *   $RT_AS            e.g. 63535
 *   $RT_ID            e.g. 40001
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type evpn-vpws;
        protocols {
            evpn {
                flexible-cross-connect-vlan-unaware;
                group fxc {
                    interface $AC_IFL_1;
                    interface $AC_IFL_2;
                    service-id {
                        local $SVC_ID_LOCAL;
                        remote $SVC_ID_REMOTE;
                    }
                }
            }
        }
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-target target:$RT_AS:$RT_ID;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL_1`, `$AC_IFL_2`): required, for each reference; `interfaces/ifl-vlan-ccc-vlan-filter`

## junos/routing-instances/l3vpn/ri-vrf-evpn-ip-prefix-routes-irb.conf

```
/*
 * Topic: VRF with an IRB interface advertising EVPN Type-5 IP prefix routes (direct next hop, MPLS), auto-export, VRF table label, import and export policies
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_type-5/mse1_mx304
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_type-5/mse1_mx304 1
 *   total 1
 * Pair with: none
 * Variables (example values from elan_evp-lan_evpn-elan_type-5/mse1_mx304):
 *   $INSTANCE_NAME    e.g. METRO_L3VPN_4075
 *   $ROUTER_ID        e.g. 10.0.0.10
 *   $IRB_UNIT         e.g. 4075
 *   $RD_SUB_ASSIGNED  e.g. 13075
 *   $IMPORT_POL       e.g. PS-METRO_L3VPN_4075-IMPORT
 *   $EXPORT_POL       e.g. PS-METRO_L3VPN_4075-EXPORT
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type vrf;
        routing-options {
            router-id $ROUTER_ID;
            auto-export;
        }
        protocols {
            evpn {
                ip-prefix-routes {
                    advertise direct-nexthop;
                    encapsulation mpls;
                }
            }
        }
        interface irb.$IRB_UNIT;
        route-distinguisher 63200:$RD_SUB_ASSIGNED;
        vrf-import $IMPORT_POL;
        vrf-export $EXPORT_POL;
        vrf-table-label;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `irb-service`: required, all related; one of 11 providers listed in MANIFEST.json
- `policy-community`: required, all related; one of `policy-options/community/cm-l3vpn`, `policy-options/community/cm-service-rt`
- `logical-interface` (`irb.$IRB_UNIT`): required, for each reference; `interfaces/ifl-irb-inet`
- `policy-statement` (`$IMPORT_POL`, `$EXPORT_POL`): required, for each reference; one of `policy-options/policy-statement/ps-import-l3vpn`, `policy-options/policy-statement/ps-l3vpn-export-tag-public-routes`

## junos/services/bgp-vpls-p2p.conf

```
/*
 * Topic: BGP-VPLS virtual-switch instance with a normalized bridge domain
 * Seen on:
 *   Junos: eline_evpl_vpls_fapm_ring_p2p/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 1
 *   total 1
 * Pair with: none
 * Variables (example values from eline_evpl_vpls_fapm_ring_p2p/ma5_mx204):
 *   $INSTANCE_NAME     e.g. vpls_group_4005
 *   $VPLS_SITE         e.g. r19
 *   $VPLS_SITE_ID      e.g. 3
 *   $SITE_RANGE        e.g. 2
 *   $LABEL_BLOCK_SIZE  e.g. 2
 *   $BD_NAME           e.g. vlan4005
 *   $VLAN              e.g. 4005
 *   $AC_IFL            e.g. xe-0/1/0.4005
 *   $RD                e.g. 10.0.0.19:44444
 *   $RT_AS             e.g. 64535
 *   $RT_ID             e.g. 44444
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type virtual-switch;
        protocols {
            vpls {
                site $VPLS_SITE {
                    site-identifier $VPLS_SITE_ID;
                }
                site-range $SITE_RANGE;
                label-block-size $LABEL_BLOCK_SIZE;
                no-tunnel-services;
            }
        }
        bridge-domains {
            $BD_NAME {
                vlan-id $VLAN;
                interface $AC_IFL;
                bridge-options {
                    no-normalization;
                }
            }
        }
        route-distinguisher $RD;
        vrf-target target:$RT_AS:$RT_ID;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`): required, for each reference; `interfaces/ifl-vlan-bridge-vlan-bridge-filter`

## junos/services/evpn-elan-port-based.conf

```
/*
 * Topic: EVPN instance (instance-type evpn), MPLS encapsulation, no control word, one interface (port-based EP-LAN)
 * Seen on:
 *   Junos: elan_ep-lan_evpn_elan/ma5_mx204
 *   EVO: (none)
 * Count:
 *   elan_ep-lan_evpn_elan/ma5_mx204 1
 *   total 1
 * Pair with: none
 * Variables (example values from elan_ep-lan_evpn_elan/ma5_mx204):
 *   $INSTANCE_NAME    e.g. MEF_EVPN_ELAN_PORT_BASED
 *   $AC_IFL           e.g. xe-0/1/0.0
 *   $LOOPBACK_V4      e.g. 10.0.0.19
 *   $RD_SUB_ASSIGNED  e.g. 4014
 *   $RT_AS            e.g. 63535
 *   $RT_ID            e.g. 4014
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type evpn;
        protocols {
            evpn {
                encapsulation mpls;
                no-control-word;
            }
        }
        interface $AC_IFL;
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-target target:$RT_AS:$RT_ID;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`): required, for each reference; `interfaces/ifl-unit-0-family-bridge-filter`

## junos/services/evpn-elan-vlan-based-floating-pw.conf

```
/*
 * Topic: EVPN instance binding an attachment circuit and a floating pseudowire interface
 * Seen on:
 *   Junos: eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304
 *   EVO: (none)
 * Count:
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   total 2
 * Pair with: none
 * Variables (example values from eline_evpl_floating_pw/mse1_mx304):
 *   $INSTANCE_NAME    e.g. 4004-evpn-floating-pw
 *   $VLAN             e.g. 4004
 *   $AC_IFL           e.g. ae10.4004
 *   $PS_INTF          e.g. ps22.4004
 *   $LOOPBACK_V4      e.g. 10.0.0.10
 *   $RD_SUB_ASSIGNED  e.g. 40004
 *   $RT_AS            e.g. 4004
 *   $RT_ID            e.g. 4004
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type evpn;
        protocols {
            evpn;
        }
        vlan-id $VLAN;
        interface $AC_IFL;
        interface $PS_INTF;
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-target target:$RT_AS:$RT_ID;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`, `$PS_INTF`): required, for each reference; one of `interfaces/ifl-vlan-bridge-esi`, `interfaces/ifl-vlan-bridge-vlan-esi-all-active-bridge-filter`

## junos/services/evpn-elan-vlan-based.conf

```
/*
 * Topic: VLAN-based EVPN E-LAN — plain / base form (instance-type evpn, Junos MX)
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_vlan-based/an1_mx204 elan_evp-lan_evpn-elan_vlan-based/an2_acx5448
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_vlan-based/an1_mx204 1
 *   elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 1
 *   total 2
 * Pair with: none
 * Variables (example values from elan_evp-lan_evpn-elan_vlan-based/an1_mx204):
 *   $INSTANCE_NAME    e.g. evpn_group_90_4011
 *   $AC_INTF          e.g. ae11
 *   $VLAN_UNIT        e.g. 4011
 *   $LOOPBACK_V4      e.g. 10.0.0.0
 *   $RD_SUB_ASSIGNED  e.g. 64011
 *   $RT_AS            e.g. 63535
 *   $RT_ID            e.g. 64011
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type evpn;
        protocols {
            evpn {
                encapsulation mpls;
            }
        }
        vlan-id none;
        no-normalization;
        interface $AC_INTF.$VLAN_UNIT;
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-target target:$RT_AS:$RT_ID;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_INTF.$VLAN_UNIT`): required, for each reference; one of `interfaces/ifl-vlan-bridge-esi`, `interfaces/ifl-vlan-bridge-vlan-esi-all-active-bridge-filter`

## junos/services/evpn-etree-vlan-based.conf

```
/*
 * Topic: EVPN E-Tree (root/leaf) E-LAN service
 * Seen on:
 *   Junos: etree_evp-tree_evpn-etree/ma4_mx204 etree_evp-tree_evpn-etree/ma5_mx204 etree_evp-tree_evpn-etree/mse1_mx304 etree_evp-tree_evpn-etree/mse2_mx304
 *   EVO: (none)
 * Count:
 *   etree_evp-tree_evpn-etree/ma4_mx204 1
 *   etree_evp-tree_evpn-etree/ma5_mx204 1
 *   etree_evp-tree_evpn-etree/mse1_mx304 1
 *   etree_evp-tree_evpn-etree/mse2_mx304 1
 *   total 4
 * Pair with: none
 * Variables (example values from etree_evp-tree_evpn-etree/ma4_mx204):
 *   $INSTANCE_NAME    e.g. evpn_group_80_4080
 *   $AC_INTF          e.g. xe-0/1/5
 *   $UNIT             e.g. 4080
 *   $VLAN             e.g. 4080
 *   $LOOPBACK_V4      e.g. 10.0.0.16
 *   $RD_SUB_ASSIGNED  e.g. 4080
 *   $RT_AS            e.g. 63536
 *   $RT_ID            e.g. 4080
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type evpn;
        protocols {
            evpn {
                interface $AC_INTF.$UNIT;
                evpn-etree;
            }
        }
        vlan-id $VLAN;
        interface $AC_INTF.$UNIT;
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-export $INSTANCE_NAME;
        vrf-target target:$RT_AS:$RT_ID;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `policy-community`: required, all related; one of `policy-options/community/cm-l3vpn`, `policy-options/community/cm-service-rt`
- `logical-interface` (`$AC_INTF.$UNIT`): required, for each reference; one of `interfaces/ifl-vlan-bridge-vlan-bridge-filter-etree-leaf`, `interfaces/vlan-bridge-esi-etree-root`
- `policy-statement` (`$INSTANCE_NAME`): required, for each reference; `policy-options/policy-statement/ps-export-l2-color`

## junos/services/evpn-vpws-port-based.conf

```
/*
 * Topic: EVPN-VPWS routing-instance (MEF E-Line)
 * Seen on:
 *   Junos: eline_evpl_evpn_vpws_mh_e2e/an1_mx204 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 eline_evpl_evpn_vpws_sh_fabric/an4_acx710
 *   EVO: (none)
 * Count:
 *   eline_evpl_evpn_vpws_mh_e2e/an1_mx204 1
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 1
 *   eline_evpl_evpn_vpws_sh_fabric/an4_acx710 1
 *   total 3
 * Pair with: none
 * Variables (example values from eline_evpl_evpn_vpws_mh_e2e/an1_mx204):
 *   $INSTANCE_NAME       e.g. evpn_group_30_4009
 *   $AC_IFL              e.g. ae11.4009
 *   $VPWS_SVC_ID_LOCAL   e.g. 1
 *   $VPWS_SVC_ID_REMOTE  e.g. 2
 *   $LOOPBACK_V4         e.g. 10.0.0.0
 *   $RD_SUB_ASSIGNED     e.g. 4999
 *   $RT_AS               e.g. 63535
 *   $RT_ID               e.g. 4999
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type evpn-vpws;
        protocols {
            evpn {
                interface $AC_IFL {
                    vpws-service-id {
                        local $VPWS_SVC_ID_LOCAL;
                        remote $VPWS_SVC_ID_REMOTE;
                    }
                }
            }
        }
        interface $AC_IFL;
        route-distinguisher $LOOPBACK_V4:$RD_SUB_ASSIGNED;
        vrf-target target:$RT_AS:$RT_ID;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`): required, for each reference; one of `interfaces/ifl-vlan-ccc-vlan-push-filter`, `interfaces/vlan-ccc-vlan-map-esi-1-unit`

## junos/services/l2circuit-floating-pw.conf

```
/*
 * Topic: Static-label Ethernet VLAN pseudowire
 * Seen on:
 *   Junos: eline_evpl_floating_pw/mse1_mx304 eline_evpl_floating_pw/mse2_mx304
 *   EVO: (none)
 * Count:
 *   eline_evpl_floating_pw/mse1_mx304 1
 *   eline_evpl_floating_pw/mse2_mx304 1
 *   total 2
 * Pair with: none
 * Variables (example values from eline_evpl_floating_pw/mse1_mx304):
 *   $REMOTE_PE_V4  e.g. 10.0.0.18
 *   $AC_IFL        e.g. ps22.0
 *   $LABEL_IN      e.g. 1000022
 *   $LABEL_OUT     e.g. 1000022
 *   $VC_ID         e.g. 10120
 */
protocols {
    l2circuit {
        neighbor $REMOTE_PE_V4 {
            interface $AC_IFL {
                static {
                    incoming-label $LABEL_IN;
                    outgoing-label $LABEL_OUT;
                }
                virtual-circuit-id $VC_ID;
                encapsulation-type ethernet-vlan;
            }
        }
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`): required, for each reference; `interfaces/ifd-ps-transport`

## junos/services/l2vpn-kompella-port-based.conf

```
/*
 * Topic: BGP L2VPN (Kompella) instance, Ethernet encapsulation, one site with one interface, no control word, flow label transmit and receive
 * Seen on:
 *   Junos: eline_epl_l2vpn/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eline_epl_l2vpn/ma5_mx204 1
 *   total 1
 * Pair with: none
 * Peers with:
 *   [eline_epl_l2vpn/an3_acx7100-48l] <-> [eline_epl_l2vpn/ma5_mx204]
 * Variables (example values from eline_epl_l2vpn/ma5_mx204):
 *   $INSTANCE_NAME         e.g. MEF_L2VPN_PORT_BASED
 *   $L2VPN_SITE            e.g. r19
 *   $AC_IFL                e.g. xe-0/1/0.0
 *   $L2VPN_REMOTE_SITE_ID  e.g. 1102
 *   $L2VPN_LOCAL_SITE_ID   e.g. 1119
 *   $RD_SUB_ASSIGNED       e.g. 100000
 *   $RT_AS                 e.g. 63535
 *   $RT_ID                 e.g. 100000
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type l2vpn;
        protocols {
            l2vpn {
                site $L2VPN_SITE {
                    interface $AC_IFL {
                        remote-site-id $L2VPN_REMOTE_SITE_ID;
                    }
                    site-identifier $L2VPN_LOCAL_SITE_ID;
                }
                encapsulation-type ethernet;
                no-control-word;
                flow-label-transmit;
                flow-label-receive;
            }
        }
        interface $AC_IFL;
        route-distinguisher 63535:$RD_SUB_ASSIGNED;
        vrf-target target:$RT_AS:$RT_ID;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`): required, for each reference; `interfaces/ifl-unit-0-family-ccc-filter`

## junos/services/l2vpn-kompella-vlan-based.conf

```
/*
 * Topic: BGP L2VPN instance with VLAN-preserving encapsulation
 * Seen on:
 *   Junos: eline_evpl_l2vpn_e2e/ma5_mx204
 *   EVO: (none)
 * Count:
 *   eline_evpl_l2vpn_e2e/ma5_mx204 1
 *   total 1
 * Pair with: none
 * Peers with:
 *   [eline_evpl_l2vpn_e2e/an3_acx7100-48l] <-> [eline_evpl_l2vpn_e2e/ma5_mx204]
 * Variables (example values from eline_evpl_l2vpn_e2e/ma5_mx204):
 *   $INSTANCE_NAME         e.g. l2vpn_group_200
 *   $L2VPN_SITE            e.g. r19
 *   $AC_IFL                e.g. xe-0/1/0.200
 *   $L2VPN_REMOTE_SITE_ID  e.g. 1102
 *   $L2VPN_LOCAL_SITE_ID   e.g. 1119
 *   $RD                    e.g. 63535:112000
 *   $RT                    e.g. 63535:102000
 */
routing-instances {
    $INSTANCE_NAME {
        instance-type l2vpn;
        protocols {
            l2vpn {
                site $L2VPN_SITE {
                    interface $AC_IFL {
                        remote-site-id $L2VPN_REMOTE_SITE_ID;
                    }
                    site-identifier $L2VPN_LOCAL_SITE_ID;
                }
                encapsulation-type ethernet-vlan;
                no-control-word;
            }
        }
        interface $AC_IFL;
        route-distinguisher $RD;
        vrf-target target:$RT;
    }
}
```

Needs (MANIFEST.json occurrence_requires; same OS):
- `logical-interface` (`$AC_IFL`): required, for each reference; `interfaces/ifl-vlan-ccc-vlan-filter`

## junos/system/packet-forwarding-options-firewall-profile-mef.conf

```
/*
 * Topic: MEF firewall profile (packet-forwarding-options firewall-profile mef-profile)
 * Seen on:
 *   Junos: elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 eline_evpl_evpn_vpws_mh_e2e/an2_acx5448
 *   EVO: (none)
 * Count:
 *   elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 1
 *   eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 1
 *   total 2
 * Pair with: none
 * Variables: none
 */
system {
    packet-forwarding-options {
        firewall-profile {
            mef-profile;
        }
    }
}
```

## _variables.md

# Snippet variable glossary

All `.conf` files under `junos/` and `evo/` are templates: identifiers that vary between deployments are written
as `$VAR`. Render a snippet by substituting each placeholder with your deployment's value. The placeholders each
snippet uses are listed in its `Variables:` header and in the glossary below. Variable names and meanings follow
the shared JVD snippet vocabulary. Lettered and numbered variables (`_A`, `_B`, `_1`, `_2`) form an ordered set; the
letters and numbers carry no other meaning.

Values left literal on purpose: the class-of-service names (forwarding classes, schedulers, the scheduler map
`SM-5G-SCHEDULER`, classifiers `CL-*` and rewrite rules `RR-*`), the UNI firewall filter names (`f_*`) and the
three-color policer names (`high_policer`, `medium_policer`, `low_policer`) and their rates, the community names other
configuration references by name (`CM-L3VPN-PUB`, `CL-*`, `RR-*`), the MTUs (9102, 9192), `unit 0` of port-based forms, the
TPID `0x88a8`, and the forwarding-profile and firewall-profile settings.

## Routers and identifiers

| Variable | What it is | Example value |
|---|---|---|
| `$LOOPBACK_V4` | Primary per-node IPv4 loopback address; prefixes the route distinguisher of EVPN and E-Tree instances. | `10.0.0.2` |
| `$ROUTER_ID` | Router identifier of an IP VRF, in IPv4 dotted-decimal form. | `10.0.0.6` |
| `$RD` | Complete route distinguisher value (BGP-VPLS, the VLAN-based BGP L2VPN, EVPN Type-5 VRFs). | `61000:13075` |
| `$RD_SUB_ASSIGNED` | Route distinguisher assigned-number subfield (after `$LOOPBACK_V4:` or the literal AS `63535:`). | `14075` |
| `$RT` | Complete route target value (`target:$RT`), in the VLAN-based BGP L2VPN. | `63535:102000` |
| `$RT_AS` | Route target administrator subfield. | `61535` |
| `$RT_ID` | Route target assigned-number subfield. | `13075` |
| `$INSTANCE_NAME` | Identity stem of a service instance: the routing-instance name, its policy-statement and its `${INSTANCE_NAME}_RT` community. | `evpn_group_80_4013` |
| `$BD_NAME` | Name of a VLAN or bridge domain inside a routing instance (MAC-VRF, virtual switch). | `V4000` |
| `$L3VPN_ID` | Service-instance-scoped L3VPN identifier: the tail of the `METRO_L3VPN_${L3VPN_ID}` community name, defined and referenced with the same value. | `4075` |

## Attachment circuits and interfaces

| Variable | What it is | Example value |
|---|---|---|
| `$IFD` | Interface-device identifier (port or aggregate), without a logical unit. | `et-0/0/13` |
| `$UNIT` | Logical-interface unit number, without the parent interface name. | `1` |
| `$AC_IFL` | Whole logical attachment-circuit interface, including its unit (`<port>.<unit>`); port-based services use unit 0. | `et-0/0/13.4075` |
| `$AC_IFL_A` | Attachment-circuit logical interface, one of a lettered set (the two UNIs of one instance or bridge domain). | `ae12.4001` |
| `$AC_IFL_B` | Attachment-circuit logical interface, one of a lettered set (the two UNIs of one instance or bridge domain). | `ae12.4002` |
| `$AC_IFL_1` | Attachment-circuit logical interface of a flexible cross-connect group; `_1`, `_2` order the group members. | `et-0/0/13.4007` |
| `$AC_IFL_2` | Attachment-circuit logical interface of a flexible cross-connect group; `_1`, `_2` order the group members. | `et-0/0/13.4008` |
| `$AC_INTF` | Attachment (access-facing) physical interface, where a form writes the unit separately (`$AC_INTF.$UNIT`). | `et-0/0/28:2` |
| `$AC_INTF_1` | First of the two attachment-circuit ports cross-connected by L2 circuit local switching. | `et-0/0/0` |
| `$AC_INTF_2` | Second of the two attachment-circuit ports cross-connected by L2 circuit local switching. | `et-0/0/51` |
| `$UNIT_1` | Unit number on `$AC_INTF_1` (L2 circuit local switching). | `2500` |
| `$UNIT_2` | Unit number on `$AC_INTF_2` (L2 circuit local switching). | `4082` |
| `$VLAN_UNIT` | Unit number of the attachment circuit on the shared edge port (`$AC_INTF.$VLAN_UNIT`). | `4011` |
| `$VLAN` | A single VLAN identifier. | `4075` |
| `$VLAN_BD` | VLAN identifier of a VLAN or bridge-domain entry and its extended VLAN list. | `4075` |
| `$VLAN_LIST` | VLAN range or list admitted by a `vlan-id-list` unit. | `4013-4014` |
| `$VLAN_OUTER` | Outer (802.1ad, TPID 0x88a8) VLAN tag of a double-tag-capable unit. | `4082` |
| `$INPUT_VID` | VLAN identifier pushed by `input-vlan-map` (normalized service VLAN). | `4009` |
| `$ESI` | Ethernet segment identifier (10 octets) of an all-active multihomed unit; the same on both routers of the segment. | `00:81:10:13:10:10:10:00:00:01` |
| `$DESCRIPTION` | Free-text `description` of a unit. | `"to UNI-A1 "` |
| `$COS_INTF` | Interface a class-of-service binding applies to (`class-of-service interfaces <name>`). | `ae55` |
| `$INPUT_FILTER` | Firewall filter applied as `filter input` on the UNI; names one of the literal UNI filters. | `f_port_based_fam_ccc` |
| `$PS_INTF` | Pseudowire-subscriber interface: the device (`ps22`) in the transport form, a service unit (`ps22.4004`) in the EVPN instance. | `ps22` |
| `$ANCHOR_PIC` | Anchor tunnel PIC (`lt-`) hosting the pseudowire-subscriber device. | `lt-0/0/0` |

## EVPN-VPWS, L2VPN and VPLS

| Variable | What it is | Example value |
|---|---|---|
| `$VPWS_SVC_ID_LOCAL` | EVPN-VPWS local service identifier; the far end uses it as its remote. | `1` |
| `$VPWS_SVC_ID_REMOTE` | EVPN-VPWS remote service identifier; the far end uses it as its local. | `2` |
| `$SVC_ID_LOCAL` | Local service identifier of a VLAN-unaware flexible cross-connect group. | `1` |
| `$SVC_ID_REMOTE` | Remote service identifier of a VLAN-unaware flexible cross-connect group. | `2` |
| `$SVC_ID_LOCAL_A` | Local VPWS service identifier of the first UNI of a VLAN-aware flexible cross-connect or two-UNI instance. | `2` |
| `$SVC_ID_REMOTE_A` | Remote VPWS service identifier of the first UNI. | `1` |
| `$SVC_ID_LOCAL_B` | Local VPWS service identifier of the second UNI. | `22` |
| `$SVC_ID_REMOTE_B` | Remote VPWS service identifier of the second UNI. | `11` |
| `$L2VPN_SITE` | Site name of a BGP L2VPN (Kompella) or E-LAN BGP-VPLS instance. | `r2` |
| `$L2VPN_LOCAL_SITE_ID` | BGP L2VPN local site identifier; the far end uses it as its remote site identifier. | `1102` |
| `$L2VPN_REMOTE_SITE_ID` | BGP L2VPN remote site identifier. | `1119` |
| `$SITE_ID` | Site identifier of an E-LAN BGP-VPLS site. | `1` |
| `$VPLS_SITE` | Site name of a point-to-point BGP-VPLS instance. | `r18` |
| `$VPLS_SITE_ID` | Site identifier of a point-to-point BGP-VPLS site. | `5` |
| `$SITE_RANGE` | Highest site identifier a BGP-VPLS instance accepts (`site-range`). | `2` |
| `$LABEL_BLOCK_SIZE` | Size of the label block a BGP-VPLS site advertises. | `2` |

## L2 circuits

| Variable | What it is | Example value |
|---|---|---|
| `$REMOTE_PE_V4` | Loopback of the remote PE of an L2 circuit (`neighbor`); the primary neighbor of the hot-standby hub. | `1.1.10.10` |
| `$HUB_LOOPBACK` | Hub loopback the PE side of a hot-standby L2 circuit points at. | `10.0.0.2` |
| `$BACKUP_LOOPBACK` | Backup PE loopback (`backup-neighbor`) of the hot-standby hub. | `10.0.0.7` |
| `$VC_ID` | Virtual-circuit identifier of an L2 circuit; the same at both ends. | `10120` |
| `$VC_ID_BACKUP` | Virtual-circuit identifier of the hot-standby backup circuit. | `3333` |
| `$LABEL_IN` | Static incoming MPLS label of a floating pseudowire. | `1000022` |
| `$LABEL_OUT` | Static outgoing MPLS label of a floating pseudowire. | `1000022` |

## IRB, IP VRF and policy

| Variable | What it is | Example value |
|---|---|---|
| `$IRB_UNIT` | IRB unit number (`irb.$IRB_UNIT`). | `4075` |
| `$IRB_ADDR` | IPv4 address with prefix length on an IRB unit: the Layer 3 gateway of a VLAN or bridge domain. | `203.0.113.1/27` |
| `$IRB_MAC` | MAC address configured on an IRB unit. | `00:01:33:44:11:12` |
| `$VGA` | Virtual gateway address of an IRB unit, shared by the routers that serve the VLAN. | `198.51.100.1` |
| `$VG_MAC` | MAC address bound to the IPv4 virtual gateway. | `00:01:33:44:11:11` |
| `$IMPORT_POL` | VRF import policy name (`vrf-import` and its policy-statement). | `PS-METRO_L3VPN_4075-IMPORT` |
| `$EXPORT_POL` | VRF export policy name (`vrf-export` and its policy-statement). | `PS-METRO_L3VPN_4075-EXPORT` |
| `$PREFIX` | IPv4 prefix in a route filter. | `203.0.113.0/24` |
| `$COLOR_COMMUNITY` | Transport-color community an export policy adds (its definition is not in the validated configurations). | `CM-TC-MAP2BRONZE` |

## byoai/TIERS.md

> **Tier qualification for this JVD.** Only `minimum` is qualified and selectable.
> The `self-contained` and `as-deployed` entries below are blocked: each service's
> attachment unit is a required selection the library cannot make. They are not
> selectable: never offer or render them.

# Configuration form tiers

<!-- GENERATED FROM configuration/snips/_composition.json by the build tooling (generate-tiers). Do not edit by hand: run `JVD_REPO=<checkout> npm run tiers -- --jvd service_provider/metro_as_a_service`. -->

This file tells the assistant which snippet files to include for each service
form at each tier. It is generated from the composition matrix, so every path
below resolves to a real snippet and every device listed is one the form is
validated on.

## What the tiers mean

| Tier | What it includes |
|---|---|
| `minimum` | Only the service construct. Assumes the device already runs the underlay and the overlay the service needs. |
| `self-contained` | Everything the emitted configuration names, resolved recursively for the target device. |
| `as-deployed` | The self-contained set plus the validated baselines this JVD runs on that device. |

A tier never implies that a larger closure is a minimal protocol requirement.
If a form's overlay, variant or dependency cannot be resolved for the target
device, the request fails closed: say so and generate nothing for it.

---

## EVPN-VPWS E-Line (EPL or EVPL)

Family e-line, form evpn-vpws. OS mode MIXED. Attachment: One attachment-circuit logical unit: unit 0 of a CCC port (EPL) or a VLAN CCC unit (EVPL), single-homed or on an all-active ESI..

### eline_epl_evpn_vpws/an3_acx7100-48l (evo)

- `minimum`: `evo/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_epl_evpn_vpws/ma1-1_acx7024 (evo)

- `minimum`: `evo/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_evpn_vpws_mh_e2e/an3_acx7100-48l (evo)

- `minimum`: `evo/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_evpn_vpws_mh_e2e/ma1-1_acx7024 (evo)

- `minimum`: `evo/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_evpn_vpws_mh_e2e/ma1-2_acx7024 (evo)

- `minimum`: `evo/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_evpn_vpws_sh_fabric/an3_acx7100-48l (evo)

- `minimum`: `evo/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_evpn_vpws_mh_e2e/an1_mx204 (junos)

- `minimum`: `junos/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_evpn_vpws_mh_e2e/an2_acx5448 (junos)

- `minimum`: `junos/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_evpn_vpws_sh_fabric/an4_acx710 (junos)

- `minimum`: `junos/services/evpn-vpws-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## EVPN-VPWS E-Line with a per-instance export policy

Family e-line, form evpn-vpws-export. OS mode EVO. Attachment: One VLAN CCC unit; the instance exports through a policy-statement of the same name..

### eline_evpl_evpn_vpws_edge/an3_acx7100-48l (evo)

- `minimum`: `evo/services/evpn-vpws-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### eline_evpl_evpn_vpws_edge/meg1_acx7100-32c (evo)

- `minimum`: `evo/services/evpn-vpws-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### eline_evpl_evpn_vpws_edge/meg2_acx7509 (evo)

- `minimum`: `evo/services/evpn-vpws-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

---

## EVPN-VPWS flexible cross-connect, VLAN-unaware

Family e-line, form evpn-fxc-vlan-unaware. OS mode MIXED. Attachment: Two VLAN CCC units bundled in one FXC group with one local/remote service-id pair..

### eline_evpl_evpn-fxc_unaware_sh/an3_acx7100-48l (evo)

- `minimum`: `evo/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-unaware-2-interfaces.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_1
  - occurrence-selection-required: logical-interface:$AC_IFL_2

### eline_evpl_evpn-fxc_unaware_sh/mse1_mx304 (junos)

- `minimum`: `junos/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-unaware-2-interfaces.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_1
  - occurrence-selection-required: logical-interface:$AC_IFL_2

---

## EVPN-VPWS flexible cross-connect, VLAN-aware

Family e-line, form evpn-fxc-vlan-aware. OS mode EVO. Attachment: Two VLAN CCC units on an all-active ESI, each with its own vpws-service-id pair..

### eline_evpl_evpn-fxc_aware_mh/ma1-1_acx7024 (evo)

- `minimum`: `evo/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-aware-2-uni-export.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL_A
  - occurrence-selection-required: logical-interface:$AC_IFL_B
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### eline_evpl_evpn-fxc_aware_mh/ma1-2_acx7024 (evo)

- `minimum`: `evo/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-aware-2-uni-export.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL_A
  - occurrence-selection-required: logical-interface:$AC_IFL_B
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### eline_evpl_evpn-fxc_aware_mh/meg1_acx7100-32c (evo)

- `minimum`: `evo/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-aware-2-uni-export.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL_A
  - occurrence-selection-required: logical-interface:$AC_IFL_B
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### eline_evpl_evpn-fxc_aware_mh/meg2_acx7509 (evo)

- `minimum`: `evo/routing-instances/evpn-vpws/ri-evpn-fxc-vlan-aware-2-uni-export.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL_A
  - occurrence-selection-required: logical-interface:$AC_IFL_B
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

---

## BGP L2VPN (Kompella) E-Line, port-based

Family e-line, form l2vpn-kompella-port-based. OS mode MIXED. Attachment: Unit 0 of a CCC port..

### eline_epl_l2vpn/an3_acx7100-48l (evo)

- `minimum`: `evo/services/l2vpn-kompella-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_epl_l2vpn/ma5_mx204 (junos)

- `minimum`: `junos/services/l2vpn-kompella-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## BGP L2VPN (Kompella) E-Line, VLAN-based

Family e-line, form l2vpn-kompella-vlan-based. OS mode MIXED. Attachment: One VLAN CCC unit..

### eline_evpl_l2vpn_e2e/an3_acx7100-48l (evo)

- `minimum`: `evo/services/l2vpn-kompella-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_l2vpn_e2e/ma5_mx204 (junos)

- `minimum`: `junos/services/l2vpn-kompella-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## BGP-VPLS point-to-point E-Line

Family e-line, form bgp-vpls-p2p. OS mode MIXED. Attachment: One VLAN bridge unit in a virtual-switch bridge domain or VLAN..

### eline_evpl_vpls_fapm_ring_p2p/ma1-2_acx7024 (evo)

- `minimum`: `evo/services/bgp-vpls-p2p.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_vpls_fapm_ring_p2p/ma5_mx204 (junos)

- `minimum`: `junos/services/bgp-vpls-p2p.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## L2circuit static floating pseudowire

Family e-line, form l2circuit-floating-pw. OS mode MIXED. Attachment: Access side: a VLAN CCC unit. Headend: unit 0 of the pseudowire-subscriber transport interface..

### eline_evpl_floating_pw/ma1-2_acx7024 (evo)

- `minimum`: `evo/services/l2circuit-floating-pw.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_floating_pw/mse1_mx304 (junos)

- `minimum`: `junos/services/l2circuit-floating-pw.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_floating_pw/mse2_mx304 (junos)

- `minimum`: `junos/services/l2circuit-floating-pw.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## EVPN instance on a floating pseudowire headend

Family e-line, form evpn-floating-pw-headend. OS mode Junos. Attachment: A pseudowire-subscriber service unit on the headend..

### eline_evpl_floating_pw/mse1_mx304 (junos)

- `minimum`: `junos/services/evpn-elan-vlan-based-floating-pw.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$PS_INTF

### eline_evpl_floating_pw/mse2_mx304 (junos)

- `minimum`: `junos/services/evpn-elan-vlan-based-floating-pw.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:$PS_INTF

---

## L2circuit hot-standby E-Line

Family e-line, form l2circuit-hot-standby. OS mode EVO. Attachment: Hub: one VLAN CCC unit with a primary and a hot-standby backup neighbor. PE: one VLAN CCC unit with hot-standby-vc-on..

### eline_evpl_l2ckt_hsb/an3_acx7100-48l (evo)

- `minimum`: `evo/services/l2circuit-hsb-hub.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### eline_evpl_l2ckt_hsb/meg1_acx7100-32c (evo)

- `minimum`: `evo/services/l2circuit-hsb-pe.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_INTF.$UNIT

### eline_evpl_l2ckt_hsb/meg2_acx7509 (evo)

- `minimum`: `evo/services/l2circuit-hsb-pe.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_INTF.$UNIT

---

## EVPN E-LAN, VLAN-based

Family e-lan, form evpn-elan-vlan-based. OS mode MIXED. Attachment: One VLAN unit per PE, single-homed or on an all-active ESI..

### elan_evp-lan_evpn-elan_vlan-based/an3_acx7100-48l (evo)

- `minimum`: `evo/services/evpn-elan-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### elan_evp-lan_evpn-elan_vlan-based/ma1-1_acx7024 (evo)

- `minimum`: `evo/services/evpn-elan-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### elan_evp-lan_evpn-elan_vlan-based/ma1-2_acx7024 (evo)

- `minimum`: `evo/services/evpn-elan-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### elan_evp-lan_evpn-elan_vlan-based/meg1_acx7100-32c (evo)

- `minimum`: `evo/services/evpn-elan-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### elan_evp-lan_evpn-elan_vlan-based/meg2_acx7509 (evo)

- `minimum`: `evo/services/evpn-elan-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### elan_evp-lan_evpn-elan_vlan-based/an1_mx204 (junos)

- `minimum`: `junos/services/evpn-elan-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_INTF.$VLAN_UNIT

### elan_evp-lan_evpn-elan_vlan-based/an2_acx5448 (junos)

- `minimum`: `junos/services/evpn-elan-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_INTF.$VLAN_UNIT

---

## EVPN E-LAN, VLAN-bundle

Family e-lan, form evpn-elan-vlan-bundle. OS mode EVO. Attachment: One unit carrying a VLAN list..

### elan_evp-lan_evpn-elan_bundle/an3_acx7100-48l (evo)

- `minimum`: `evo/services/evpn-elan-vlan-bundle.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### elan_evp-lan_evpn-elan_bundle/meg1_acx7100-32c (evo)

- `minimum`: `evo/services/evpn-elan-vlan-bundle.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### elan_evp-lan_evpn-elan_bundle/meg2_acx7509 (evo)

- `minimum`: `evo/services/evpn-elan-vlan-bundle.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

---

## EVPN E-LAN, port-based (EP-LAN)

Family e-lan, form evpn-elan-port-based. OS mode MIXED. Attachment: Unit 0 of a port..

### elan_ep-lan_evpn_elan/an3_acx7100-48l (evo)

- `minimum`: `evo/routing-instances/evpn-elan/ri-evpn-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### elan_ep-lan_evpn_elan/ma1-2_acx7024 (evo)

- `minimum`: `evo/routing-instances/evpn-elan/ri-evpn-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

### elan_ep-lan_evpn_elan/ma5_mx204 (junos)

- `minimum`: `junos/services/evpn-elan-port-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL

---

## BGP-VPLS E-LAN

Family e-lan, form bgp-vpls. OS mode EVO. Attachment: One VLAN bridge unit in a virtual-switch VLAN..

### elan_evp-lan_vpls_e2e_ms/an3_acx7100-48l (evo)

- `minimum`: `evo/services/bgp-vpls.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### elan_evp-lan_vpls_e2e_ms/ma1-2_acx7024 (evo)

- `minimum`: `evo/services/bgp-vpls.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-provider-closure-failed: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### elan_evp-lan_vpls_e2e_ms/meg2_acx7509 (evo)

- `minimum`: `evo/services/bgp-vpls.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

---

## EVPN E-LAN with an IRB gateway

Family irb, form evpn-elan-irb. OS mode MIXED. Attachment: One VLAN unit per PE and the IRB unit that routes the VLAN..

### elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l (evo)

- `minimum`: `evo/routing-instances/evpn-elan/ri-evpn-elan-irb.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT

### elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c (evo)

- `minimum`: `evo/routing-instances/evpn-elan/ri-evpn-elan-irb.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT

### elan_evp-lan_evpn-elan_type-5/meg2_acx7509 (evo)

- `minimum`: `evo/routing-instances/evpn-elan/ri-evpn-elan-irb.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT

### elan_evp-lan_evpn-elan_type-5/mse1_mx304 (junos)

- `minimum`: `junos/routing-instances/evpn-elan/ri-virtual-switch-bridge-domain-irb-default-gateway-do-not-advertise.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT

---

## IP VRF with EVPN Type-5 routes

Family l3vpn, form l3vpn-evpn-type5. OS mode MIXED. Attachment: The IRB unit of the EVPN E-LAN with an IRB gateway form..

### elan_evp-lan_evpn-elan_type-5/an3_acx7100-48l (evo)

- `minimum`: `evo/routing-instances/l3vpn/ri-l3vpn-evpn-vrf-policy.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT
  - occurrence-selection-required: policy-statement:$IMPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$IMPORT_POL
  - occurrence-selection-required: policy-statement:$EXPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$EXPORT_POL

### elan_evp-lan_evpn-elan_type-5/meg1_acx7100-32c (evo)

- `minimum`: `evo/routing-instances/l3vpn/ri-l3vpn-evpn-vrf-policy-rt.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT
  - occurrence-selection-required: policy-statement:$IMPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$IMPORT_POL
  - occurrence-selection-required: policy-statement:$EXPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$EXPORT_POL

### elan_evp-lan_evpn-elan_type-5/meg2_acx7509 (evo)

- `minimum`: `evo/routing-instances/l3vpn/ri-l3vpn-evpn-vrf-policy-rt.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT
  - occurrence-selection-required: policy-statement:$IMPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$IMPORT_POL
  - occurrence-selection-required: policy-statement:$EXPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$EXPORT_POL

### elan_evp-lan_evpn-elan_type-5/mse1_mx304 (junos)

- `minimum`: `junos/routing-instances/l3vpn/ri-vrf-evpn-ip-prefix-routes-irb.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: irb-service:source-occurrence
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:irb.$IRB_UNIT
  - occurrence-selection-required: policy-statement:$IMPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$IMPORT_POL
  - occurrence-selection-required: policy-statement:$EXPORT_POL
  - occurrence-provider-closure-failed: policy-statement:$EXPORT_POL

---

## EVPN E-Tree

Family e-tree, form evpn-etree. OS mode Junos. Attachment: One VLAN bridge unit per PE, marked root or leaf..

### etree_evp-tree_evpn-etree/ma4_mx204 (junos)

- `minimum`: `junos/services/evpn-etree-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_INTF.$UNIT
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### etree_evp-tree_evpn-etree/ma5_mx204 (junos)

- `minimum`: `junos/services/evpn-etree-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_INTF.$UNIT
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### etree_evp-tree_evpn-etree/mse1_mx304 (junos)

- `minimum`: `junos/services/evpn-etree-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_INTF.$UNIT
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

### etree_evp-tree_evpn-etree/mse2_mx304 (junos)

- `minimum`: `junos/services/evpn-etree-vlan-based.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: policy-community:source-occurrence
  - occurrence-selection-required: logical-interface:$AC_INTF.$UNIT
  - occurrence-selection-required: policy-statement:$INSTANCE_NAME
  - occurrence-provider-closure-failed: policy-statement:$INSTANCE_NAME

---

## L2circuit local switching (E-Access)

Family e-access, form l2circuit-local-switching. OS mode EVO. Attachment: Two VLAN CCC units on the same PE..

### eaccess_l2ckt_lsw/ma3_acx7100-48l (evo)

- `minimum`: `evo/protocols/l2circuit-lsw.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_INTF_1.$UNIT_1
  - occurrence-selection-required: logical-interface:$AC_INTF_2.$UNIT_2

---

## EVPN-VPWS local switching (E-Access)

Family e-access, form evpn-vpws-local-switching. OS mode EVO. Attachment: Two VLAN CCC units on the same PE, each with a vpws-service-id pair..

### eaccess_evpn-vpws_lsw/ma3_acx7100-48l (evo)

- `minimum`: `evo/routing-instances/evpn-vpws/ri-evpn-vpws-2-uni-control-word.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_A
  - occurrence-selection-required: logical-interface:$AC_IFL_B

---

## Bridge-domain local switching (E-Access)

Family e-access, form bridge-domain-local-switching. OS mode Junos. Attachment: Two VLAN bridge units in one bridge domain..

### eaccess_evpn-vpws_lsw/ma5_mx204 (junos)

- `minimum`: `junos/bridge-domains/bridge-domain-local-switch.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_A
  - occurrence-selection-required: logical-interface:$AC_IFL_B

### eaccess_l2ckt_lsw/ma5_mx204 (junos)

- `minimum`: `junos/bridge-domains/bridge-domain-local-switch.conf`
- `self-contained` / `as-deployed`: **Blocked until the complete bound dependency plan validates.**
  - occurrence-selection-required: logical-interface:$AC_IFL_A
  - occurrence-selection-required: logical-interface:$AC_IFL_B

---

## byoai/DEFAULTS.md

# Auto-fill Defaults — Metro as a Service

This file is part of the [BYOAI](README.md) corpus. It lists the values the assistant uses when the user does not supply
one. Every value is taken from the snippet headers and the device configurations of this JVD. Bundled into
`jvd-maas-snips.md` by `regenerate-bundle.sh`.

## Device inventory

Each router was captured once per service test; the configuration file of a router in a service folder is
`configuration/conf/<service>/<router>.conf`.

| Router | OS | Role | Loopback (RD prefix) |
|---|---|---|---|
| an1_mx204 | Junos | Access Node (AN) | 10.0.0.0 |
| an2_acx5448 | Junos | Access Node (AN) | 10.0.0.1 |
| an3_acx7100-48l | EVO | Access Node (AN) | 10.0.0.2 |
| an4_acx710 | Junos | Access Node (AN) | 10.0.0.3 |
| ma1-1_acx7024 | EVO | Metro Access (MA) | 10.0.0.17 |
| ma1-2_acx7024 | EVO | Metro Access (MA) | 10.0.0.18 |
| ma3_acx7100-48l | EVO | Metro Access (MA) | 10.0.0.15 |
| ma4_mx204 | Junos | Metro Access (MA) | 10.0.0.16 |
| ma5_mx204 | Junos | Metro Access (MA) | 10.0.0.19 |
| meg1_acx7100-32c | EVO | Metro Edge Gateway (MEG) | 10.0.0.6 |
| meg2_acx7509 | EVO | Metro Edge Gateway (MEG) | 10.0.0.7 |
| mse1_mx304 | Junos | Multi-Services Edge (MSE) | 10.0.0.10 |
| mse2_mx304 | Junos | Multi-Services Edge (MSE) | 10.0.0.11 |

Device-choice shortcuts: EVO = an3, ma1-1, ma1-2, ma3, meg1, meg2; Junos = an1, an2, an4, ma4, ma5, mse1, mse2.

## First validated instance per service

| Service | Instance name (`$INSTANCE_NAME`) | Routers |
|---|---|---|
| EVPN-VPWS E-Line (EPL) | `MEF_EVPN_VPWS_PORT_BASED` | an3, ma1-1 |
| EVPN-VPWS E-Line (EVPL) | `evpn_group_30_4009`, `evpn_group_20_4010` | an1, an2, ma1-2; an4 |
| EVPN-VPWS with export policy | `evpn_group_edge_4000` | an3, meg1, meg2 |
| EVPN flexible cross-connect, VLAN-unaware | `evpn_group_4007` | an3, mse1 |
| EVPN flexible cross-connect, VLAN-aware | `evpn_vpws_fxc_aware` | ma1-1, ma1-2, meg1, meg2 |
| BGP L2VPN, port-based / VLAN-based | `MEF_L2VPN_PORT_BASED` / `l2vpn_group_200` | an3, ma5 |
| BGP-VPLS point-to-point | `vpls_group_4005` | ma1-2, ma5 |
| EVPN on a floating pseudowire headend | `4004-evpn-floating-pw` | mse1, mse2 |
| EVPN E-LAN, VLAN-based | `evpn_group_90_4011` | an1, an2, an3, ma1-1, ma1-2, meg1, meg2 |
| EVPN E-LAN, VLAN-bundle | `evpn_group_80_4013` | an3, meg1, meg2 |
| EVPN E-LAN, port-based | `MEF_EVPN_ELAN_PORT_BASED` | an3, ma1-2, ma5 |
| BGP-VPLS E-LAN | `vpls_group_103_4012` | an3, ma1-2, meg2 |
| EVPN E-LAN with IRB / IP VRF with Type-5 | `evpn_group_60_4075` / `METRO_L3VPN_4075` | an3, meg1, meg2, mse1 |
| EVPN E-Tree | `evpn_group_80_4080` | ma4, ma5, mse1, mse2 |
| EVPN-VPWS local switching | `lsw_evpn_vpws_group_90_4082` | ma3 |

Numbering for N services: increment the trailing number of the instance name, the VLAN, the unit and the route
distinguisher and route target numbers by 1 per service; keep the router's loopback and port.

## Identifiers

| Item | Default | Rule |
|---|---|---|
| Route distinguisher (EVPN, E-Tree) | `$LOOPBACK_V4:$RD_SUB_ASSIGNED`, e.g. `10.0.0.18:4014` | per router (its own loopback) |
| Route distinguisher (BGP-VPLS, EVPL L2VPN) | `$RD`, e.g. `63535:1894012`, `10.0.0.18:44444` | per router |
| Route distinguisher (EPL L2VPN) | `63535:$RD_SUB_ASSIGNED` | per router |
| Route target | `target:$RT_AS:$RT_ID`, e.g. `63535:4014` | the same on every router of the service |
| VPWS service identifiers | local `1`, remote `2` | swapped at the far end |
| L2VPN site identifiers | local `1102`, remote `1119` | swapped at the far end |
| ESI (all-active) | `$ESI`, e.g. `00:81:10:13:10:10:10:00:00:01` | the same on both routers of a multihomed segment |
| Attachment unit | `$AC_IFL` = port.unit; unit = VLAN for VLAN-based services, `0` for port-based | |
| Virtual-circuit ID (L2 circuit) | e.g. `2006`, backup `3333` | the same at both ends |

## Class of service and filters (literal — JVD constants)

Forwarding classes, classifiers (`CL-8021P`, `CL-MPLS`), rewrite rules (`RR-8021P`, `RR-MPLS`), the scheduler map
`SM-5G-SCHEDULER`, the UNI filters (`f_vlan-based_fam_ccc`, `f_elan-evpn`, …) and the three-color policers
(`high_policer`, `medium_policer`, `low_policer`) are literal names: keep them as the snippets write them. `$INPUT_FILTER`
names the filter the service's UNI uses.

## Missing values

If a value the selected snips need is not listed here and the user did not supply it, ask for it — every missing value in one batch — then generate. A credential may instead take the angle-bracket placeholder shown in the snip header. Never invent a value, and never answer a missing value with the "I cannot generate this from the snip library" refusal: that sentence is reserved for a service, form or device the library does not contain.

## byoai/OUTPUT_FORMAT.md

# Output Format

This file is part of the [BYOAI](README.md) corpus. It defines the exact shape every generation must take. Bundled into `jvd-maas-snips.md` by `regenerate-bundle.sh`.

## 1. `Inputs used:` block (always first)

Every generation begins with a YAML comment block listing **every** value picked or accepted:

```yaml
# Inputs used:
# mode: auto                   # or "interview"
# form: minimum
# devices:
#   an3: { name: <hostname>, os: evo, loopback4: <addr> }
#   ma5: { name: <hostname>, os: junos, loopback4: <addr> }
# services:
#   - { kind: <evpn-vpws|evpn-vpws-export|evpn-fxc-vlan-unaware|evpn-fxc-vlan-aware|l2vpn-kompella-port-based|l2vpn-kompella-vlan-based|bgp-vpls-p2p|l2circuit-floating-pw|evpn-floating-pw-headend|l2circuit-hot-standby|evpn-elan-vlan-based|evpn-elan-vlan-bundle|evpn-elan-port-based|bgp-vpls|evpn-elan-irb|l3vpn-evpn-type5|evpn-etree|l2circuit-local-switching|evpn-vpws-local-switching|bridge-domain-local-switching>,
#       count: <int>,
#       start_id: <int>,
#       ac_ifl: <ifd.unit>,
#       rt: <rt_as:rt_id>,
#       rd: <admin:assigned> }
# snips_used:
#   - evo/services/evpn-vpws-port-based.conf
#   - ...
```

This block makes every generation reproducible — the user can paste it back to regenerate the same output.

## 2. One fenced `text` block per device

Each device block starts with a `# device:` label and groups its snips with `/* snips/<path> */` section comments:

```text
# device: <hostname>
/* snips/<path-to-snip>.conf */
<rendered config block>

/* snips/<path-to-next-snip>.conf */
<rendered config block>
```

Drop the leading C-style `/* … */` documentation header from each snip when emitting. Keep one `/* snips/<path> */` line as the section comment.

## 3. `Notes:` section (always last)

Bullets covering:

- The prerequisites the device must already run: the snip's `Pair with:` entries, the applicable entries of its Needs list and the requirements TIERS.md lists under the Blocked entry for that device. Name them; do not render them.
- Inputs defaulted because the user did not provide them.
- Cross-device consistency the user must verify: the routers of one service use the same instance name and route target; an EVPN-VPWS or flexible cross-connect service swaps the local and remote VPWS service identifiers between its two ends; a BGP L2VPN swaps its local and remote site identifiers; an L2 circuit uses the same virtual-circuit ID at both ends; the routers of a multihomed segment share its ESI.
- Anything that is by-pattern rather than validated on that exact device.

## Refusal

If the request cannot be fulfilled from the snip library, do not apologise. Say exactly:

```
I cannot generate this from the snip library because <one reason>.
```

…and stop.
