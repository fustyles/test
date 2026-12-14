window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">天數</variable>
    <variable id="var_2">成功天數</variable>
    <variable id="var_3">目前連續</variable>
    <variable id="var_4">最長連續</variable>
    <variable id="var_5">頁數</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">天數</field>
        <value name="VALUE">
          <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
        </value>
        <next>
          <block type="variables_set_local" id="blk_set5">
            <field name="VAR" id="var_2">成功天數</field>
            <value name="VALUE">
              <block type="math_number" id="blk_num6">
                <field name="NUM">0</field>
              </block>
            </value>
            <next>
              <block type="variables_set_local" id="blk_set7">
                <field name="VAR" id="var_3">目前連續</field>
                <value name="VALUE">
                  <block type="math_number" id="blk_num8">
                    <field name="NUM">0</field>
                  </block>
                </value>
                <next>
                  <block type="variables_set_local" id="blk_set9">
                    <field name="VAR" id="var_4">最長連續</field>
                    <value name="VALUE">
                      <block type="math_number" id="blk_num10">
                        <field name="NUM">0</field>
                      </block>
                    </value>
                    <next>
                      <block type="controls_repeat_ext" id="blk_rep11">
                        <value name="TIMES">
                          <shadow type="math_number" id="shd12">
                            <field name="NUM">0</field>
                          </shadow>
                          <block type="variables_get" id="blk_get13">
                            <field name="VAR" id="var_1">天數</field>
                          </block>
                        </value>
                        <statement name="DO">
                          <block type="javascript_data_input_scratch" id="blk_input14">
                            <value name="TEXT">
                              <shadow type="text_noquotes" id="shd15">
                                <field name="TEXT"></field>
                              </shadow>
                            </value>
                            <next>
                              <block type="variables_set_local" id="blk_set17">
                                <field name="VAR" id="var_5">頁數</field>
                                <value name="VALUE">
                                  <block type="javascript_data_input_get_scratch" id="blk_answer16"></block>
                                </value>
                                <next>
                                  <block type="controls_if" id="blk_if18">
                                    <mutation else="1"></mutation>
                                    <value name="IF0">
                                      <block type="logic_compare" id="blk_cmp19">
                                        <field name="OP">GTE</field>
                                        <value name="A">
                                          <block type="variables_get" id="blk_get20">
                                            <field name="VAR" id="var_5">頁數</field>
                                          </block>
                                        </value>
                                        <value name="B">
                                          <block type="math_number" id="blk_num21">
                                            <field name="NUM">20</field>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                    <statement name="DO0">
                                      <block type="math_change" id="blk_chg22">
                                        <field name="VAR" id="var_2">成功天數</field>
                                        <value name="DELTA">
                                          <shadow type="math_number" id="shd23">
                                            <field name="NUM">1</field>
                                          </shadow>
                                        </value>
                                        <next>
                                          <block type="math_change" id="blk_chg24">
                                            <field name="VAR" id="var_3">目前連續</field>
                                            <value name="DELTA">
                                              <shadow type="math_number" id="shd25">
                                                <field name="NUM">1</field>
                                              </shadow>
                                            </value>
                                            <next>
                                              <block type="controls_if" id="blk_if26">
                                                <value name="IF0">
                                                  <block type="logic_compare" id="blk_cmp27">
                                                    <field name="OP">GT</field>
                                                    <value name="A">
                                                      <block type="variables_get" id="blk_get28">
                                                        <field name="VAR" id="var_3">目前連續</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <block type="variables_get" id="blk_get29">
                                                        <field name="VAR" id="var_4">最長連續</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <statement name="DO0">
                                                  <block type="variables_set_local" id="blk_set30">
                                                    <field name="VAR" id="var_4">最長連續</field>
                                                    <value name="VALUE">
                                                      <block type="variables_get" id="blk_get31">
                                                        <field name="VAR" id="var_3">目前連續</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </statement>
                                              </block>
                                            </next>
                                          </block>
                                        </next>
                                      </block>
                                    </statement>
                                    <statement name="ELSE">
                                      <block type="variables_set_local" id="blk_set32">
                                        <field name="VAR" id="var_3">目前連續</field>
                                        <value name="VALUE">
                                          <block type="math_number" id="blk_num33">
                                            <field name="NUM">0</field>
                                          </block>
                                        </value>
                                      </block>
                                    </statement>
                                  </block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </statement>
                        <next>
                          <block type="javascript_data_output" id="blk_output34">
                            <value name="TEXT">
                              <shadow type="text" id="shd35">
                                <field name="TEXT"></field>
                              </shadow>
                              <block type="variables_get" id="blk_get36">
                                <field name="VAR" id="var_2">成功天數</field>
                              </block>
                            </value>
                            <next>
                              <block type="javascript_data_output" id="blk_output37">
                                <value name="TEXT">
                                  <shadow type="text" id="shd38">
                                    <field name="TEXT"></field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get39">
                                    <field name="VAR" id="var_4">最長連續</field>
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
</xml>
`;
