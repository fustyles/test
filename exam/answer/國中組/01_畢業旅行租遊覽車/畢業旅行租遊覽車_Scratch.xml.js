window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">學生人數</variable>
    <variable type="other" id="var_2">座位數</variable>
    <variable type="other" id="var_3">每車學生數</variable>
  </variables>
  <block type="javascript_start_scratch" id="blk_start" x="30" y="30">
    <next>
      <block type="javascript_data_input_scratch" id="blk_input1">
        <value name="TEXT">
          <shadow type="text_noquotes" id="shd2">
            <field name="TEXT"></field>
          </shadow>
        </value>
        <next>
          <block type="variables_set_other" id="blk_set4">
            <field name="VAR" id="var_1" variabletype="other">學生人數</field>
            <value name="VALUE">
              <shadow type="text_noquotes" id="shd5">
                <field name="TEXT">0</field>
              </shadow>
              <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
            </value>
            <next>
              <block type="javascript_data_input_scratch" id="blk_input6">
                <value name="TEXT">
                  <shadow type="text_noquotes" id="shd7">
                    <field name="TEXT"></field>
                  </shadow>
                </value>
                <next>
                  <block type="variables_set_other" id="blk_set9">
                    <field name="VAR" id="var_2" variabletype="other">座位數</field>
                    <value name="VALUE">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT">0</field>
                      </shadow>
                      <block type="javascript_data_input_get_scratch" id="blk_answer8"></block>
                    </value>
                    <next>
                      <block type="variables_set_other" id="blk_set11">
                        <field name="VAR" id="var_3" variabletype="other">每車學生數</field>
                        <value name="VALUE">
                          <shadow type="text_noquotes" id="shd12">
                            <field name="TEXT">0</field>
                          </shadow>
                          <block type="math_arithmetic" id="blk_arith13">
                            <field name="OP">MINUS</field>
                            <value name="A">
                              <shadow type="math_number" id="shd14">
                                <field name="NUM">0</field>
                              </shadow>
                              <block type="variables_get_other" id="blk_get15">
                                <field name="VAR" id="var_2" variabletype="other">座位數</field>
                              </block>
                            </value>
                            <value name="B">
                              <shadow type="math_number" id="shd16">
                                <field name="NUM">1</field>
                              </shadow>
                            </value>
                          </block>
                        </value>
                        <next>
                          <block type="javascript_data_output_scratch" id="blk_output17">
                            <value name="TEXT">
                              <shadow type="text_noquotes" id="shd18">
                                <field name="TEXT"></field>
                              </shadow>
                              <block type="math_round" id="blk_round19">
                                <field name="OP">ROUNDUP</field>
                                <value name="NUM">
                                  <shadow type="math_number" id="shd20">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="math_arithmetic" id="blk_arith21">
                                    <field name="OP">DIVIDE</field>
                                    <value name="A">
                                      <shadow type="math_number" id="shd22">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get23">
                                        <field name="VAR" id="var_1" variabletype="other">學生人數</field>
                                      </block>
                                    </value>
                                    <value name="B">
                                      <shadow type="math_number" id="shd24">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get25">
                                        <field name="VAR" id="var_3" variabletype="other">每車學生數</field>
                                      </block>
                                    </value>
                                  </block>
                                </value>
                              </block>
                            </value>
                          </block>
                        </next>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </next>
  </block>
</xml>
`;
