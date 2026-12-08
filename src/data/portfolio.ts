export type ArchitectureLayer = 'edge' | 'compute' | 'data' | 'observability';

export type ProjectCategory = 'Multi-Cloud & IaC' | 'FinOps & Automation' | 'Mobile & On-Device ML';

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: ArchitectureLayer;
  protocol: string;
  detail: string;
}

export interface ProjectOutcome {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  category: ProjectCategory;
  title: string;
  subtitle: string;
  summary: string;
  outcomes: ProjectOutcome[];
  stack: string[];
  repoRef: string;
  repoUrl: string;
  architecture: {
    region: string;
    pattern: string;
    nodes: ArchitectureNode[];
    snippetLanguage: 'hcl' | 'python' | 'dart';
    snippetFilename: string;
    snippetCode: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  credential: string;
  institution: string;
  location: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: 'Google Cloud' | 'Oracle Cloud Infrastructure';
  level: string;
  validity: string;
  verifyUrl: string;
}

export interface PostMortemItem {
  id: string;
  incidentCode: string;
  title: string;
  date: string;
  severity: string;
  duration: string;
  impactSummary: string;
  beforeMetric: { label: string; value: string };
  afterMetric: { label: string; value: string };
  deltaLabel: string;
  rootCause: string;
  resolution: string;
  diffFilename: string;
  diffSnippet: string;
  actionItems: string[];
}

export const PROFILE = {
  name: 'Iremide Isaac-Oloye',
  role: 'Cloud Engineer · GCP Architect · Multi-Cloud Infrastructure',
  certification: 'GCP Professional Cloud Architect · Associate Cloud Engineer · OCI Architect Associate',
  region: 'GCP · OCI · Multi-Cloud',
  location: 'Remote · Open to Relocation (Tokyo)',
  runtime: 'Terraform · GCP · OCI · Python',
  availability: 'Open to Remote Cloud, DevOps & Infrastructure Engineering roles (Open to Tokyo relocation)',
  email: 'itsjustmeiremide@gmail.com',
  phone: '(343) 463-2507',
  githubHandle: 'Iremide007',
  githubUrl: 'https://github.com/Iremide007',
  linkedinUrl: 'https://www.linkedin.com/in/iremideoloye',
  portfolioSiteUrl: 'https://iremide007.github.io',
  resumePdfUrl: '/assets/aistudio/Iremide_Isaac_Oloye_Cloud_Engineer_Resume-v2_66311f35.pdf',
  bio: 'GCP Certified Professional Cloud Architect and Associate Cloud Engineer with hands-on experience designing, deploying, and automating cloud infrastructure across Google Cloud Platform (GCP) and Oracle Cloud Infrastructure (OCI), with foundational exposure to Azure and AWS. Combines Terraform IaC, VPC networking, least-privilege IAM, and Python automation with customer-facing troubleshooting.',
  skills: ['Terraform', 'GCP & OCI', 'VPC Networking', 'IAM Security', 'Python Automation', 'Linux & Windows'],
  baselineMetrics: [
    { label: 'Active Certifications', value: '5 Cloud Certs' },
    { label: 'Primary Clouds', value: 'GCP & OCI' },
    { label: 'Core Automation', value: 'Terraform + Python' },
    { label: 'Relocation Target', value: 'Remote / Tokyo' },
  ],
  skillMatrix: [
    {
      group: 'Cloud Platforms',
      items: [
        'Google Cloud Platform (GCP)',
        'Oracle Cloud Infrastructure (OCI)',
        'Microsoft Azure (Foundational)',
        'AWS (Foundational)',
      ],
    },
    {
      group: 'Infrastructure & Networking',
      items: [
        'VPC & VCN Networking',
        'Subnets & Routing Tables',
        'Firewalls & Least-Privilege IAM',
        'DNS, Cloud Storage & DR Backups',
      ],
    },
    {
      group: 'IaC & Automation',
      items: [
        'Terraform Infrastructure as Code',
        'Python Automation & Health Probes',
        'Git & GitHub Actions CI',
        'Google Workspace APIs',
      ],
    },
    {
      group: 'OS & Virtualization',
      items: [
        'Linux Server Administration',
        'Windows Server',
        'VMware & Hyper-V',
        'SQL & Database Administration',
      ],
    },
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'multi-cloud-network-automation',
    index: '01',
    category: 'Multi-Cloud & IaC',
    title: 'Multi-Cloud Network Infrastructure Automation',
    subtitle: 'Terraform Provisioning Across GCP VPCs & OCI VCNs with Python Health Probes',
    summary:
      'Architected and provisioned cross-cloud network infrastructure spanning Google Cloud Platform (GCP) and Oracle Cloud Infrastructure (OCI) using modular Terraform. Eliminates manual console drift by codifying isolated VPCs/VCNs, custom subnets, routing tables, least-privilege firewall policies, and automated Python endpoint latency checks.',
    outcomes: [
      { label: 'Cloud Providers', value: 'GCP + OCI' },
      { label: 'Config Drift', value: '0% (IaC)' },
      { label: 'Health Checks', value: 'Automated Python' },
    ],
    stack: ['Terraform', 'GCP VPC', 'OCI VCN', 'Python', 'GitHub Actions'],
    repoRef: 'Iremide007/multi-cloud-network-automation',
    repoUrl: 'https://github.com/Iremide007/multi-cloud-network-automation',
    architecture: {
      region: 'GCP + OCI Multi-Cloud',
      pattern: 'Terraform Modules → Isolated GCP VPC & OCI VCN → Firewall & IAM → Python Probe',
      nodes: [
        {
          id: 'tf-iac',
          label: 'Terraform Modules',
          sublabel: 'GCP & OCI Providers',
          layer: 'edge',
          protocol: 'HCL · GitHub CI',
          detail: 'Versioned Terraform modules provisioning deterministic network topologies across GCP and OCI.',
        },
        {
          id: 'gcp-vpc',
          label: 'GCP Custom VPC',
          sublabel: 'Subnets + Cloud Router',
          layer: 'compute',
          protocol: 'Private Google Access',
          detail: 'Isolated regional subnets, custom route tables, and restrictive ingress/egress firewall rules.',
        },
        {
          id: 'oci-vcn',
          label: 'OCI VCN Topology',
          sublabel: 'Security Lists + Gateways',
          layer: 'data',
          protocol: 'Stateful Security Rules',
          detail: 'Dedicated Oracle Cloud VCN with segmented public/private tiers and least-privilege IAM policies.',
        },
        {
          id: 'py-probe',
          label: 'Python Health Monitor',
          sublabel: 'Latency & Endpoint Probe',
          layer: 'observability',
          protocol: 'HTTP / TCP Telemetry',
          detail: 'Automated Python verification scripts measuring cross-cloud endpoint availability and RTT latency.',
        },
      ],
      snippetLanguage: 'hcl',
      snippetFilename: 'modules/network/gcp_vpc.tf',
      snippetCode: `resource "google_compute_network" "multi_cloud_vpc" {
  name                    = "prod-isolated-vpc"
  auto_create_subnetworks = false
  routing_mode            = "REGIONAL"
}

resource "google_compute_subnetwork" "private_tier" {
  name                     = "private-subnet-01"
  ip_cidr_range            = var.private_subnet_cidr
  region                   = var.gcp_region
  network                  = google_compute_network.multi_cloud_vpc.id
  private_ip_google_access = true
}

resource "google_compute_firewall" "deny_untrusted_ingress" {
  name      = "allow-ssh-iap-only"
  network   = google_compute_network.multi_cloud_vpc.name
  direction = "INGRESS"
  priority  = 1000

  allow {
    protocol = "tcp"
    ports    = ["22"]
  }
  source_ranges = ["35.235.240.0/20"] # Identity-Aware Proxy only
}`,
    },
  },
  {
    id: 'gcp-cloud-cost-optimizer',
    index: '02',
    category: 'FinOps & Automation',
    title: 'GCP Cloud Cost Optimizer',
    subtitle: 'Serverless Python Auditing for Orphaned Disks & Idle Resource Reclamation',
    summary:
      'Built an automated serverless Python auditing utility for Google Cloud Platform that scans regional Compute Engine zones for unattached persistent disks, stale snapshots, and idle storage allocations, surfacing actionable cost-reduction reports while enforcing safe dry-run guardrails.',
    outcomes: [
      { label: 'Target Waste', value: 'Orphaned Disks' },
      { label: 'Execution Mode', value: 'Dry-Run Safe' },
      { label: 'Runtime', value: 'Serverless Python' },
    ],
    stack: ['Python', 'Google Cloud SDK', 'Compute Engine API', 'Cloud Scheduler', 'IAM'],
    repoRef: 'Iremide007/gcp-cloud-cost-optimizer',
    repoUrl: 'https://github.com/Iremide007/gcp-cloud-cost-optimizer',
    architecture: {
      region: 'GCP Multi-Zone Audit',
      pattern: 'Cloud Scheduler → Python Audit Function → Compute API Scan → Cost Report / Cleanup',
      nodes: [
        {
          id: 'sched',
          label: 'Cloud Scheduler',
          sublabel: 'Weekly FinOps Trigger',
          layer: 'edge',
          protocol: 'OIDC Invoker',
          detail: 'Scheduled automated execution scanning target GCP projects without manual intervention.',
        },
        {
          id: 'py-audit',
          label: 'Python Auditor',
          sublabel: 'Compute & Disk Scanner',
          layer: 'compute',
          protocol: 'google-cloud-compute',
          detail: 'Enumerates persistent disks across zones, filtering resources with empty users[] attachment lists.',
        },
        {
          id: 'iam-guard',
          label: 'Least-Privilege SA',
          sublabel: 'Scoped IAM Guardrails',
          layer: 'data',
          protocol: 'Dry-Run / Snapshot First',
          detail: 'Validates age thresholds and exclusion labels before flagging or archiving unattached volumes.',
        },
        {
          id: 'finops-log',
          label: 'Spend Telemetry',
          sublabel: 'Reclaimable GB Report',
          layer: 'observability',
          protocol: 'Structured JSON Log',
          detail: 'Outputs monthly projected savings and disk metadata for engineering review.',
        },
      ],
      snippetLanguage: 'python',
      snippetFilename: 'optimizer/audit_disks.py',
      snippetCode: `from google.cloud import compute_v1

def find_unattached_disks(project_id: str, dry_run: bool = True) -> list[dict]:
    disk_client = compute_v1.DisksClient()
    findings = []

    for zone, response in disk_client.aggregated_list(project=project_id):
        for disk in response.disks or []:
            if not disk.users and disk.labels.get("keep-unattached") != "true":
                findings.append({
                    "zone": zone.replace("zones/", ""),
                    "name": disk.name,
                    "size_gb": disk.size_gb,
                    "disk_type": disk.type_.split("/")[-1],
                    "action": "flagged (dry-run)" if dry_run else "archived",
                })
    return findings`,
    },
  },
  {
    id: 'gods-eye-privacy-app',
    index: '03',
    category: 'Mobile & On-Device ML',
    title: "God's Eye — Real-Time Visual Privacy Application",
    subtitle: 'Cross-Platform On-Device Computer Vision for Shoulder-Surfing Detection',
    summary:
      'Engineered a cross-platform mobile security application in Flutter and Dart that detects shoulder-surfing and unauthorized onlookers in real time. Built native camera and ML processing pipelines across Android (Kotlin) and iOS (Swift) with zero cloud data transmission to enforce strict user privacy.',
    outcomes: [
      { label: 'Cloud Data Sent', value: '0 Bytes (Local)' },
      { label: 'Native Pipelines', value: 'Kotlin + Swift' },
      { label: 'Inference Mode', value: 'Real-Time On-Device' },
    ],
    stack: ['Flutter', 'Dart', 'Kotlin (Android)', 'Swift (iOS)', 'On-Device Computer Vision'],
    repoRef: 'Mobile Privacy Engineering',
    repoUrl: 'https://github.com/Iremide007',
    architecture: {
      region: 'On-Device Edge (iOS & Android)',
      pattern: 'Native Camera Stream → Local ML Inference → Privacy Alert Shield → Zero Cloud Egress',
      nodes: [
        {
          id: 'cam',
          label: 'Native Camera Feed',
          sublabel: 'Kotlin & Swift Channels',
          layer: 'edge',
          protocol: 'Platform Channels',
          detail: 'Low-overhead camera frame capture bridged directly from native iOS/Android APIs to Flutter.',
        },
        {
          id: 'ml',
          label: 'On-Device Vision ML',
          sublabel: 'Multi-Face Gaze Detection',
          layer: 'compute',
          protocol: 'Local NPU / CPU',
          detail: 'Detects secondary faces and background gaze vectors entirely in local memory.',
        },
        {
          id: 'privacy',
          label: 'Zero-Egress Guarantee',
          sublabel: 'No Cloud Storage / API',
          layer: 'data',
          protocol: 'Air-Gapped Frames',
          detail: 'Frames are discarded immediately after inference; zero biometric or video data ever leaves the device.',
        },
        {
          id: 'shield',
          label: 'Privacy Overlay UI',
          sublabel: 'Instant Alert & Dimming',
          layer: 'observability',
          protocol: '< 50ms Trigger',
          detail: 'Triggers instant visual alert or screen privacy mask when an unauthorized onlooker is detected.',
        },
      ],
      snippetLanguage: 'dart',
      snippetFilename: 'lib/services/privacy_channel.dart',
      snippetCode: `import 'package:flutter/services.dart';

class OnDevicePrivacyMonitor {
  static const _channel = MethodChannel('com.iremide.godseye/vision');

  /// Streams local inference events from native Kotlin / Swift ML pipelines.
  /// No camera frames or biometric vectors ever leave device memory.
  Future<bool> evaluateOnlookerRisk() async {
    final result = await _channel.invokeMapMethod<String, dynamic>('analyzeFrame');
    final detectedFaces = (result?['faceCount'] as int?) ?? 0;
    return detectedFaces > 1;
  }
}`,
    },
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-dulano-cloud',
    role: 'Cloud & IT Solutions Specialist',
    organization: 'Dulano Naturals Ltd',
    location: 'Lagos, Nigeria (Remote / Hybrid)',
    period: '2023 — Present',
    summary:
      'Designing, deploying, and maintaining cloud compute, networking, and storage infrastructure across Google Cloud Platform (GCP) and Oracle Cloud Infrastructure (OCI) for secure internal operations.',
    highlights: [
      'Designed, deployed, and maintained cloud compute and storage infrastructure across GCP and OCI to support internal business operations and secure data access.',
      'Configured isolated VPC networks, custom firewall rules, least-privilege IAM roles, and proactive system monitoring across multi-cloud environments.',
      'Audited cloud resource utilization and spending patterns to eliminate idle capacity, optimize system performance, and improve overall cost efficiency.',
      'Automated repetitive administrative workflows and built lightweight internal tools using Python and Google Workspace APIs.',
    ],
    stack: ['GCP', 'OCI', 'Terraform', 'VPC & IAM', 'Python', 'Google Workspace APIs'],
  },
  {
    id: 'exp-rpm-support',
    role: 'Customer Service Representative',
    organization: 'RPM Groups',
    location: 'Ottawa, ON',
    period: 'Jan 2022 — Jul 2022',
    summary:
      'Frontline technical troubleshooting, incident escalation, and operational support in a high-volume customer environment.',
    highlights: [
      'Resolved 50–70 daily customer inquiries involving technical troubleshooting, order processing, and service escalations.',
      'Partnered directly with technical support engineers to diagnose complex issues and maintain high customer retention.',
      'Consistently met or exceeded monthly KPIs for call quality, first-contact resolution, and customer satisfaction.',
    ],
    stack: ['Technical Troubleshooting', 'Incident Triage', 'SLA Adherence', 'Cross-Team Escalation'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-uoft',
    credential: 'Certificate in Cloud Computing',
    institution: 'University of Toronto',
    location: 'Toronto, ON',
  },
  {
    id: 'edu-algonquin',
    credential: 'Advanced Diploma, Game Development',
    institution: 'Algonquin College',
    location: 'Ottawa, ON',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'gcp-pca',
    title: 'Google Cloud Certified – Professional Cloud Architect',
    issuer: 'Google Cloud',
    level: 'Professional',
    validity: '2024 – 2027',
    verifyUrl: 'https://www.linkedin.com/in/iremideoloye',
  },
  {
    id: 'gcp-ace',
    title: 'Google Cloud Certified – Associate Cloud Engineer',
    issuer: 'Google Cloud',
    level: 'Associate',
    validity: '2024 – 2027',
    verifyUrl: 'https://www.linkedin.com/in/iremideoloye',
  },
  {
    id: 'gcp-gwa',
    title: 'Google Cloud Certified – Associate Google Workspace Administrator',
    issuer: 'Google Cloud',
    level: 'Associate',
    validity: '2026 – 2029',
    verifyUrl: 'https://www.linkedin.com/in/iremideoloye',
  },
  {
    id: 'oci-aa',
    title: 'Oracle Cloud Infrastructure – Architect Associate',
    issuer: 'Oracle Cloud Infrastructure',
    level: 'Associate',
    validity: '2026 – 2029',
    verifyUrl: 'https://www.linkedin.com/in/iremideoloye',
  },
  {
    id: 'oci-cf',
    title: 'Oracle Cloud Infrastructure – Certified Foundations',
    issuer: 'Oracle Cloud Infrastructure',
    level: 'Foundations',
    validity: '2026 – 2029',
    verifyUrl: 'https://www.linkedin.com/in/iremideoloye',
  },
];

export const CERTIFICATION_DOMAINS = [
  {
    title: 'Multi-Cloud Architecture',
    items: [
      'GCP & OCI enterprise network topology & segmentation',
      'High-availability compute, backups & disaster recovery',
      'Foundational cross-cloud design across Azure & AWS',
    ],
  },
  {
    title: 'Security & IAM Governance',
    items: [
      'Least-privilege IAM roles & service account scoping',
      'Custom VPC firewall policies & Identity-Aware Proxy',
      'Google Workspace security & administrative automation',
    ],
  },
  {
    title: 'Infrastructure as Code',
    items: [
      'Modular Terraform provisioning across GCP and OCI',
      'GitHub Actions validation & zero-drift deployments',
      'Python health probes & endpoint latency verification',
    ],
  },
  {
    title: 'FinOps & Systems Operations',
    items: [
      'Cloud utilization audits & orphaned disk reclamation',
      'Linux, Windows Server, VMware & Hyper-V administration',
      'Proactive uptime monitoring & structured incident triage',
    ],
  },
];

export const POST_MORTEMS: PostMortemItem[] = [
  {
    id: 'case-01',
    incidentCode: 'Architecture Case #01',
    title: 'Eliminating cross-cloud VPC drift between GCP and OCI',
    date: '2025-11-18',
    severity: 'Infrastructure · Configuration Drift',
    duration: 'Standardized via Terraform',
    impactSummary:
      'Manual console edits across separate GCP and OCI accounts introduced mismatched subnet CIDRs and overly permissive ingress rules, slowing environment replication.',
    beforeMetric: { label: 'Provisioning Method', value: 'Manual Console' },
    afterMetric: { label: 'Provisioning Method', value: 'Terraform + Python CI' },
    deltaLabel: 'Zero drift · Reproducible multi-cloud',
    rootCause:
      'Network rules, routing tables, and IAM bindings were maintained independently in cloud consoles without shared state or automated endpoint validation.',
    resolution:
      'Codified both GCP VPCs and OCI VCNs into reusable Terraform modules with restrictive IAP-only SSH rules, paired with automated Python latency and reachability verification scripts.',
    diffFilename: 'scripts/check_endpoints.py',
    diffSnippet: `import time
import urllib.request

def probe_endpoint(url: str, timeout_s: float = 3.0) -> dict:
    started = time.perf_counter()
    req = urllib.request.Request(url, method="GET")
    with urllib.request.urlopen(req, timeout=timeout_s) as resp:
        latency_ms = round((time.perf_counter() - started) * 1000, 2)
        return {"url": url, "status": resp.status, "latency_ms": latency_ms}`,
    actionItems: [
      'Locked all VPC, subnet, and firewall definitions behind pull-reviewed Terraform plans.',
      'Replaced broad 0.0.0.0/0 SSH access with Identity-Aware Proxy (35.235.240.0/20) ranges.',
      'Added automated Python endpoint probes to verify multi-cloud routing after every apply.',
    ],
  },
  {
    id: 'case-02',
    incidentCode: 'Architecture Case #02',
    title: 'Reclaiming orphaned GCP persistent disks & cutting idle spend',
    date: '2026-04-09',
    severity: 'FinOps · Storage Waste Audit',
    duration: 'Automated Weekly Audit',
    impactSummary:
      'Ephemeral test VMs deleted without delete-disk flags left unattached persistent disks and snapshots accumulating recurring monthly storage charges.',
    beforeMetric: { label: 'Disk Auditing', value: 'Ad-Hoc Manual' },
    afterMetric: { label: 'Disk Auditing', value: 'Automated Dry-Run Script' },
    deltaLabel: 'Continuous waste detection',
    rootCause:
      'Default Compute Engine disk retention policies preserved detached volumes indefinitely once instances were terminated, with no automated inventory alert.',
    resolution:
      'Built gcp-cloud-cost-optimizer in Python using the Compute Engine API to aggregate disk inventories across all zones, flag unattached volumes lacking keep-unattached labels, and surface safe reclamation reports.',
    diffFilename: 'optimizer/policy_rules.yaml',
    diffSnippet: `audit_policy:
  target_resource: compute.googleapis.com/Disk
  condition: users_length == 0
  exempt_label: keep-unattached=true
  default_mode: dry_run
  actions:
    - emit_structured_savings_report
    - require_label_confirmation_before_snapshot_archive`,
    actionItems: [
      'Enforced dry-run safety defaults and explicit keep-unattached labels to prevent accidental deletion.',
      'Scheduled recurring multi-zone disk and storage utilization audits across GCP projects.',
      'Paired cloud spend monitoring with Google Workspace API administrative automation.',
    ],
  },
];
