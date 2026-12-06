%% record_MAX30102_to_biomed_data.m
% MATLAB R2018a
% Records ESP32/MAX30102 raw serial data into biomed_data.txt.
%
% IMPORTANT:
% 1. Upload ESP32_MAX30102_RAW_100Hz.ino first.
% 2. CLOSE Arduino Serial Monitor before running this script.
% 3. Change COM5 below if your ESP32 uses another COM port.
% 4. Keep your finger still on the MAX30102 during recording.

clear;
clc;

%% SETTINGS
portName = 'COM7';       % Change if needed
baudRate = 115200;
recordSeconds = 120;     % Recommended: 120 s
outputFile = fullfile(pwd,'biomed_data.txt');

fprintf('Recording raw MAX30102 data for %d seconds...\n',recordSeconds);
fprintf('Output file: %s\n\n',outputFile);

%% Open serial port
s = serial(portName, ...
    'BaudRate',baudRate, ...
    'Terminator','LF', ...
    'Timeout',5);

fid = -1;

try
    fopen(s);

    % Opening the serial port can reset an ESP32.
    % Wait for boot + the 5-s stabilization delay in the Arduino sketch.
    pause(7);

    % Remove anything already buffered.
    flushinput(s);

    fid = fopen(outputFile,'w');
    if fid == -1
        error('Could not create biomed_data.txt.');
    end

    fprintf(fid,'Time_ms,RED,IR\n');

    sampleCount = 0;
    tStart = tic;

    while toc(tStart) < recordSeconds
        if s.BytesAvailable > 0
            line = strtrim(fgetl(s));

            % Parse only numeric CSV lines.
            values = sscanf(line,'%f,%f,%f');

            if numel(values) == 3
                timeMs = values(1);
                redVal = values(2);
                irVal  = values(3);

                fprintf(fid,'%.0f,%.0f,%.0f\n',timeMs,redVal,irVal);
                sampleCount = sampleCount + 1;

                if mod(sampleCount,1000) == 0
                    fprintf('Captured %d samples...\n',sampleCount);
                end
            end
        end
    end

    fclose(fid);
    fid = -1;

    fclose(s);
    delete(s);
    clear s;

    fprintf('\nRecording finished.\n');
    fprintf('Captured samples: %d\n',sampleCount);
    fprintf('Expected at 100 Hz for %d s: about %d samples\n', ...
        recordSeconds,recordSeconds*100);
    fprintf('Saved file: %s\n',outputFile);

    if sampleCount < 0.8*recordSeconds*100
        warning(['Much fewer samples than expected were captured. ' ...
                 'Check COM port, USB cable, baud rate, or sensor communication.']);
    end

catch ME
    if fid ~= -1
        fclose(fid);
    end

    try
        fclose(s);
    catch
    end

    try
        delete(s);
    catch
    end

    rethrow(ME);
end
