import { motion } from 'framer-motion';
import { 
  Code, Copy, ExternalLink, Shield, CheckCircle2, 
  FileText, Lock, Clock, Users
} from 'lucide-react';
import { WalletState } from '../types';

interface SmartContractProps {
  wallet: WalletState;
}

const contractABI = `[
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [
      { "name": "recordHash", "type": "string" },
      { "name": "category", "type": "uint8" }
    ],
    "name": "addRecord",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "name": "doctor", "type": "address" },
      { "name": "accessLevel", "type": "uint8" },
      { "name": "expiry", "type": "uint256" }
    ],
    "name": "grantAccess",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "name": "doctor", "type": "address" }
    ],
    "name": "revokeAccess",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "name": "recordId", "type": "uint256" }
    ],
    "name": "accessRecord",
    "outputs": [
      { "name": "", "type": "string" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      { "name": "contact", "type": "address" },
      { "name": "timeLockHours", "type": "uint256" }
    ],
    "name": "addEmergencyContact",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "triggerEmergency",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "name": "owner", "type": "address" },
      { "indexed": false, "name": "recordId", "type": "uint256" },
      { "indexed": false, "name": "ipfsHash", "type": "string" }
    ],
    "name": "RecordAdded",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "name": "owner", "type": "address" },
      { "indexed": true, "name": "doctor", "type": "address" },
      { "indexed": false, "name": "accessLevel", "type": "uint8" }
    ],
    "name": "AccessGranted",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "name": "owner", "type": "address" },
      { "indexed": true, "name": "recordId", "type": "uint256" },
      { "indexed": true, "name": "accessor", "type": "address" }
    ],
    "name": "RecordAccessed",
    "type": "event"
  }
]`;

const solidityCode = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract MedVault {
    struct MedicalRecord {
        string ipfsHash;
        uint8 category;
        uint256 timestamp;
        bool exists;
    }

    struct AccessGrant {
        address doctor;
        uint8 accessLevel; // 0=read, 1=read_write
        uint256 expiry;
        bool active;
    }

    struct EmergencyContact {
        address contact;
        uint256 timeLock;
        bool active;
    }

    address public owner;
    uint256 public recordCount;
    
    mapping(uint256 => MedicalRecord) public records;
    mapping(address => uint256[]) private ownerRecords;
    mapping(uint256 => AccessGrant[]) private recordAccess;
    mapping(address => EmergencyContact[]) private emergencyContacts;
    
    event RecordAdded(address indexed owner, uint256 indexed recordId, string ipfsHash);
    event AccessGranted(address indexed owner, address indexed doctor, uint8 accessLevel);
    event AccessRevoked(address indexed owner, address indexed doctor);
    event RecordAccessed(address indexed owner, uint256 indexed recordId, address indexed accessor);
    event EmergencyTriggered(address indexed owner, address indexed contact);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function addRecord(string memory _ipfsHash, uint8 _category) 
        external onlyOwner 
    {
        recordCount++;
        records[recordCount] = MedicalRecord({
            ipfsHash: _ipfsHash,
            category: _category,
            timestamp: block.timestamp,
            exists: true
        });
        ownerRecords[msg.sender].push(recordCount);
        emit RecordAdded(msg.sender, recordCount, _ipfsHash);
    }

    function grantAccess(address _doctor, uint8 _accessLevel, uint256 _expiry) 
        external onlyOwner 
    {
        require(_accessLevel <= 1, "Invalid access level");
        require(_expiry > block.timestamp, "Invalid expiry");
        
        // Grant access to all records
        uint256[] memory myRecords = ownerRecords[msg.sender];
        for (uint i = 0; i < myRecords.length; i++) {
            recordAccess[myRecords[i]].push(AccessGrant({
                doctor: _doctor,
                accessLevel: _accessLevel,
                expiry: _expiry,
                active: true
            }));
        }
        emit AccessGranted(msg.sender, _doctor, _accessLevel);
    }

    function revokeAccess(address _doctor) external onlyOwner {
        uint256[] memory myRecords = ownerRecords[msg.sender];
        for (uint i = 0; i < myRecords.length; i++) {
            AccessGrant[] storage grants = recordAccess[myRecords[i]];
            for (uint j = 0; j < grants.length; j++) {
                if (grants[j].doctor == _doctor) {
                    grants[j].active = false;
                }
            }
        }
        emit AccessRevoked(msg.sender, _doctor);
    }

    function accessRecord(uint256 _recordId) 
        external view returns (string memory) 
    {
        MedicalRecord memory record = records[_recordId];
        require(record.exists, "Record not found");
        
        // Check if caller is owner
        if (msg.sender == owner) return record.ipfsHash;
        
        // Check access grants
        AccessGrant[] memory grants = recordAccess[_recordId];
        for (uint i = 0; i < grants.length; i++) {
            if (grants[i].doctor == msg.sender && 
                grants[i].active && 
                grants[i].expiry > block.timestamp) {
                emit RecordAccessed(owner, _recordId, msg.sender);
                return record.ipfsHash;
            }
        }
        revert("Access denied");
    }
}`;

export default function SmartContract({ wallet }: SmartContractProps) {
  const contractAddress = '0x7a2B...9f4E';

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Smart Contract</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
          View and interact with the MedVault smart contract on Polygon
        </p>
      </div>

      {/* Contract Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
          <h3 className="font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <Code size={18} style={{ color: '#2b8fff' }} />
            Contract Details
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Contract Address</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-mono" style={{ color: 'var(--text-primary)' }}>{contractAddress}</span>
                <button className="p-1 rounded hover:bg-white/10">
                  <Copy size={14} style={{ color: 'var(--text-muted)' }} />
                </button>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Network</span>
              <span className="text-sm" style={{ color: 'var(--text-primary)' }}>Polygon Mainnet</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Compiler</span>
              <span className="text-sm" style={{ color: 'var(--text-primary)' }}>Solidity 0.8.20</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Optimization</span>
              <span className="text-sm" style={{ color: 'var(--text-primary)' }}>Enabled (200 runs)</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>License</span>
              <span className="text-sm" style={{ color: 'var(--text-primary)' }}>MIT</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Verified</span>
              <span className="text-sm flex items-center gap-1" style={{ color: '#10b981' }}>
                <CheckCircle2 size={14} /> Yes
              </span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
          <h3 className="font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <Shield size={18} style={{ color: '#10b981' }} />
            Contract Statistics
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Total Records Stored</span>
              <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>1,247</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Active Users</span>
              <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>342</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Access Grants</span>
              <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>891</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Emergency Triggers</span>
              <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>12</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Total Transactions</span>
              <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>4,523</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Gas Used (avg)</span>
              <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>~$0.002</span>
            </div>
          </div>
        </div>
      </div>

      {/* Functions */}
      <div className="p-5 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
        <h3 className="font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
          <FileText size={18} style={{ color: '#8b5cf6' }} />
          Contract Functions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { name: 'addRecord', type: 'write', desc: 'Store new medical record hash', icon: FileText, color: '#2b8fff' },
            { name: 'grantAccess', type: 'write', desc: 'Grant doctor access to records', icon: Users, color: '#10b981' },
            { name: 'revokeAccess', type: 'write', desc: 'Revoke doctor access', icon: Lock, color: '#ef4444' },
            { name: 'accessRecord', type: 'read', desc: 'Access a specific record', icon: FileText, color: '#8b5cf6' },
            { name: 'addEmergencyContact', type: 'write', desc: 'Add emergency contact', icon: Clock, color: '#f59e0b' },
            { name: 'triggerEmergency', type: 'write', desc: 'Trigger emergency access', icon: Shield, color: '#ef4444' },
          ].map(fn => (
            <div key={fn.name} className="p-3 rounded-lg" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
              <div className="flex items-center gap-2 mb-1">
                <fn.icon size={14} style={{ color: fn.color }} />
                <span className="text-sm font-mono font-medium" style={{ color: 'var(--text-primary)' }}>{fn.name}</span>
                <span className="px-1.5 py-0.5 rounded text-xs" style={{ 
                  backgroundColor: fn.type === 'write' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(43, 143, 255, 0.15)',
                  color: fn.type === 'write' ? '#f59e0b' : '#2b8fff'
                }}>
                  {fn.type}
                </span>
              </div>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{fn.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Source Code */}
      <div className="p-5 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <Code size={18} style={{ color: '#06b6d4' }} />
            Source Code (Solidity)
          </h3>
          <div className="flex gap-2">
            <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                    style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>
              <Copy size={12} /> Copy
            </button>
            <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                    style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>
              <ExternalLink size={12} /> Polygonscan
            </button>
          </div>
        </div>
        <pre className="p-4 rounded-lg overflow-x-auto text-xs leading-relaxed font-mono"
             style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#94a3b8', maxHeight: '400px' }}>
          {solidityCode}
        </pre>
      </div>

      {/* ABI */}
      <div className="p-5 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <Code size={18} style={{ color: '#f59e0b' }} />
            Contract ABI
          </h3>
          <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                  style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>
            <Copy size={12} /> Copy ABI
          </button>
        </div>
        <pre className="p-4 rounded-lg overflow-x-auto text-xs leading-relaxed font-mono"
             style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#94a3b8', maxHeight: '300px' }}>
          {contractABI}
        </pre>
      </div>

      {/* Interact */}
      {wallet.connected && (
        <div className="p-5 rounded-xl" style={{ 
          background: 'linear-gradient(135deg, rgba(43, 143, 255, 0.08), rgba(139, 92, 246, 0.08))',
          border: '1px solid rgba(43, 143, 255, 0.2)'
        }}>
          <h3 className="font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Quick Interact</h3>
          <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
            Call contract functions directly from your connected wallet.
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90"
                    style={{ background: 'linear-gradient(135deg, #2b8fff, #1470f5)' }}>
              View My Records
            </button>
            <button className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                    style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>
              Check Access Grants
            </button>
            <button className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                    style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>
              View Audit Events
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
