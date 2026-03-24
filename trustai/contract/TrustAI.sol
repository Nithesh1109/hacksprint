// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract TrustAI {
    // Struct to store interaction logs
    struct Log {
        string query;
        string response;
        uint256 timestamp;
        address user;
    }

    // Array to store all logs
    Log[] private logs;

    // Event emitted when a log is stored
    event LogStored(
        uint256 indexed id,
        address indexed user,
        uint256 timestamp
    );

    /**
     * @dev Store a query-response pair on the blockchain
     * @param _query The user's query
     * @param _response The AI's response
     */
    function storeLog(string memory _query, string memory _response) public {
        require(bytes(_query).length > 0, "Query cannot be empty");
        require(bytes(_response).length > 0, "Response cannot be empty");

        Log memory newLog = Log({
            query: _query,
            response: _response,
            timestamp: block.timestamp,
            user: msg.sender
        });

        logs.push(newLog);

        emit LogStored(logs.length - 1, msg.sender, block.timestamp);
    }

    /**
     * @dev Retrieve all logs
     * @return Array of all Log structs
     */
    function getLogs() public view returns (Log[] memory) {
        return logs;
    }

    /**
     * @dev Get the total count of logs
     * @return Total number of logs stored
     */
    function getLogCount() public view returns (uint256) {
        return logs.length;
    }

    /**
     * @dev Retrieve a specific log by ID
     * @param id The index of the log to retrieve
     * @return The Log struct at the given index
     */
    function getLogById(uint256 id) public view returns (Log memory) {
        require(id < logs.length, "Log ID out of bounds");
        return logs[id];
    }

    /**
     * @dev Get logs stored by a specific user
     * @param user The address of the user
     * @return Array of logs created by the specified user
     */
    function getLogsByUser(address user) public view returns (Log[] memory) {
        uint256 count = 0;

        // Count logs by user
        for (uint256 i = 0; i < logs.length; i++) {
            if (logs[i].user == user) {
                count++;
            }
        }

        // Create array of user logs
        Log[] memory userLogs = new Log[](count);
        uint256 index = 0;

        for (uint256 i = 0; i < logs.length; i++) {
            if (logs[i].user == user) {
                userLogs[index] = logs[i];
                index++;
            }
        }

        return userLogs;
    }

    /**
     * @dev Get logs within a time range
     * @param startTime The start timestamp (inclusive)
     * @param endTime The end timestamp (inclusive)
     * @return Array of logs created within the specified time range
     */
    function getLogsByTimeRange(uint256 startTime, uint256 endTime) public view returns (Log[] memory) {
        require(startTime <= endTime, "Invalid time range");

        uint256 count = 0;

        // Count logs in time range
        for (uint256 i = 0; i < logs.length; i++) {
            if (logs[i].timestamp >= startTime && logs[i].timestamp <= endTime) {
                count++;
            }
        }

        // Create array of logs in range
        Log[] memory rangeLogs = new Log[](count);
        uint256 index = 0;

        for (uint256 i = 0; i < logs.length; i++) {
            if (logs[i].timestamp >= startTime && logs[i].timestamp <= endTime) {
                rangeLogs[index] = logs[i];
                index++;
            }
        }

        return rangeLogs;
    }
}
