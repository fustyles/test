window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">人數</variable>
    <variable id="var_2">最多球數</variable>
    <variable id="var_3">冠軍人數</variable>
    <variable id="var_4">最小座號</variable>
    <variable id="var_5">座號</variable>
    <variable id="var_6">球數</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">人數</field>
        <value name="VALUE">
          <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
        </value>
        <next>
          <block type="variables_set_local" id="blk_set5">
            <field name="VAR" id="var_2">最多球數</field>
            <value name="VALUE">
              <block type="math_number" id="blk_num6">
                <field name="NUM">-1</field>
              </block>
            </value>
            <next>
              <block type="variables_set_local" id="blk_set7">
                <field name="VAR" id="var_3">冠軍人數</field>
                <value name="VALUE">
                  <block type="math_number" id="blk_num8">
                    <field name="NUM">0</field>
                  </block>
                </value>
                <next>
                  <block type="variables_set_local" id="blk_set9">
                    <field name="VAR" id="var_4">最小座號</field>
                    <value name="VALUE">
                      <block type="math_number" id="blk_num10">
                        <field name="NUM">0</field>
                      </block>
                    </value>
                    <next>
                      <block type="variables_set_local" id="blk_set11">
                        <field name="VAR" id="var_5">座號</field>
                        <value name="VALUE">
                          <block type="math_number" id="blk_num12">
                            <field name="NUM">0</field>
                          </block>
                        </value>
                        <next>
                          <block type="controls_repeat_ext" id="blk_rep13">
                            <value name="TIMES">
                              <shadow type="math_number" id="shd14">
                                <field name="NUM">0</field>
                              </shadow>
                              <block type="variables_get" id="blk_get15">
                                <field name="VAR" id="var_1">人數</field>
                              </block>
                            </value>
                            <statement name="DO">
                              <block type="math_change" id="blk_chg16">
                                <field name="VAR" id="var_5">座號</field>
                                <value name="DELTA">
                                  <shadow type="math_number" id="shd17">
                                    <field name="NUM">1</field>
                                  </shadow>
                                </value>
                                <next>
                                  <block type="javascript_data_input_scratch" id="blk_input18">
                                    <value name="TEXT">
                                      <shadow type="text_noquotes" id="shd19">
                                        <field name="TEXT"></field>
                                      </shadow>
                                    </value>
                                    <next>
                                      <block type="variables_set_local" id="blk_set21">
                                        <field name="VAR" id="var_6">球數</field>
                                        <value name="VALUE">
                                          <block type="javascript_data_input_get_scratch" id="blk_answer20"></block>
                                        </value>
                                        <next>
                                          <block type="controls_if" id="blk_if22">
                                            <mutation elseif="1"></mutation>
                                            <value name="IF0">
                                              <block type="logic_compare" id="blk_cmp23">
                                                <field name="OP">GT</field>
                                                <value name="A">
                                                  <block type="variables_get" id="blk_get24">
                                                    <field name="VAR" id="var_6">球數</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="variables_get" id="blk_get25">
                                                    <field name="VAR" id="var_2">最多球數</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <statement name="DO0">
                                              <block type="variables_set_local" id="blk_set26">
                                                <field name="VAR" id="var_2">最多球數</field>
                                                <value name="VALUE">
                                                  <block type="variables_get" id="blk_get27">
                                                    <field name="VAR" id="var_6">球數</field>
                                                  </block>
                                                </value>
                                                <next>
                                                  <block type="variables_set_local" id="blk_set28">
                                                    <field name="VAR" id="var_3">冠軍人數</field>
                                                    <value name="VALUE">
                                                      <block type="math_number" id="blk_num29">
                                                        <field name="NUM">1</field>
                                                      </block>
                                                    </value>
                                                    <next>
                                                      <block type="variables_set_local" id="blk_set30">
                                                        <field name="VAR" id="var_4">最小座號</field>
                                                        <value name="VALUE">
                                                          <block type="variables_get" id="blk_get31">
                                                            <field name="VAR" id="var_5">座號</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </next>
                                                  </block>
                                                </next>
                                              </block>
                                            </statement>
                                            <value name="IF1">
                                              <block type="logic_compare" id="blk_cmp32">
                                                <field name="OP">EQ</field>
                                                <value name="A">
                                                  <block type="variables_get" id="blk_get33">
                                                    <field name="VAR" id="var_6">球數</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="variables_get" id="blk_get34">
                                                    <field name="VAR" id="var_2">最多球數</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <statement name="DO1">
                                              <block type="math_change" id="blk_chg35">
                                                <field name="VAR" id="var_3">冠軍人數</field>
                                                <value name="DELTA">
                                                  <shadow type="math_number" id="shd36">
                                                    <field name="NUM">1</field>
                                                  </shadow>
                                                </value>
                                              </block>
                                            </statement>
                                          </block>
                                        </next>
                                      </block>
                                    </next>
                                  </block>
                                </next>
                              </block>
                            </statement>
                            <next>
                              <block type="javascript_data_output" id="blk_output37">
                                <value name="TEXT">
                                  <shadow type="text" id="shd38">
                                    <field name="TEXT"></field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get39">
                                    <field name="VAR" id="var_2">最多球數</field>
                                  </block>
                                </value>
                                <next>
                                  <block type="javascript_data_output" id="blk_output40">
                                    <value name="TEXT">
                                      <shadow type="text" id="shd41">
                                        <field name="TEXT"></field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get42">
                                        <field name="VAR" id="var_3">冠軍人數</field>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="javascript_data_output" id="blk_output43">
                                        <value name="TEXT">
                                          <shadow type="text" id="shd44">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="variables_get" id="blk_get45">
                                            <field name="VAR" id="var_4">最小座號</field>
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
            </next>
          </block>
        </next>
      </block>
    </next>
  </block>
</xml>
`;
