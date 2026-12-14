window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">天數</variable>
    <variable id="var_2">連續達標</variable>
    <variable id="var_3">最長達標</variable>
    <variable id="var_4">連續進步</variable>
    <variable id="var_5">最長進步</variable>
    <variable id="var_6">前一天</variable>
    <variable id="var_7">步數</variable>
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
            <field name="VAR" id="var_2">連續達標</field>
            <value name="VALUE">
              <block type="math_number" id="blk_num6">
                <field name="NUM">0</field>
              </block>
            </value>
            <next>
              <block type="variables_set_local" id="blk_set7">
                <field name="VAR" id="var_3">最長達標</field>
                <value name="VALUE">
                  <block type="math_number" id="blk_num8">
                    <field name="NUM">0</field>
                  </block>
                </value>
                <next>
                  <block type="variables_set_local" id="blk_set9">
                    <field name="VAR" id="var_4">連續進步</field>
                    <value name="VALUE">
                      <block type="math_number" id="blk_num10">
                        <field name="NUM">0</field>
                      </block>
                    </value>
                    <next>
                      <block type="variables_set_local" id="blk_set11">
                        <field name="VAR" id="var_5">最長進步</field>
                        <value name="VALUE">
                          <block type="math_number" id="blk_num12">
                            <field name="NUM">0</field>
                          </block>
                        </value>
                        <next>
                          <block type="variables_set_local" id="blk_set13">
                            <field name="VAR" id="var_6">前一天</field>
                            <value name="VALUE">
                              <block type="math_number" id="blk_num14">
                                <field name="NUM">100000</field>
                              </block>
                            </value>
                            <next>
                              <block type="controls_repeat_ext" id="blk_rep15">
                                <value name="TIMES">
                                  <shadow type="math_number" id="shd16">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get17">
                                    <field name="VAR" id="var_1">天數</field>
                                  </block>
                                </value>
                                <statement name="DO">
                                  <block type="javascript_data_input_scratch" id="blk_input18">
                                    <value name="TEXT">
                                      <shadow type="text_noquotes" id="shd19">
                                        <field name="TEXT"></field>
                                      </shadow>
                                    </value>
                                    <next>
                                      <block type="variables_set_local" id="blk_set21">
                                        <field name="VAR" id="var_7">步數</field>
                                        <value name="VALUE">
                                          <block type="javascript_data_input_get_scratch" id="blk_answer20"></block>
                                        </value>
                                        <next>
                                          <block type="controls_if" id="blk_if22">
                                            <mutation else="1"></mutation>
                                            <value name="IF0">
                                              <block type="logic_compare" id="blk_cmp23">
                                                <field name="OP">GTE</field>
                                                <value name="A">
                                                  <block type="variables_get" id="blk_get24">
                                                    <field name="VAR" id="var_7">步數</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="math_number" id="blk_num25">
                                                    <field name="NUM">8000</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <statement name="DO0">
                                              <block type="math_change" id="blk_chg26">
                                                <field name="VAR" id="var_2">連續達標</field>
                                                <value name="DELTA">
                                                  <shadow type="math_number" id="shd27">
                                                    <field name="NUM">1</field>
                                                  </shadow>
                                                </value>
                                              </block>
                                            </statement>
                                            <statement name="ELSE">
                                              <block type="variables_set_local" id="blk_set28">
                                                <field name="VAR" id="var_2">連續達標</field>
                                                <value name="VALUE">
                                                  <block type="math_number" id="blk_num29">
                                                    <field name="NUM">0</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </statement>
                                            <next>
                                              <block type="controls_if" id="blk_if30">
                                                <value name="IF0">
                                                  <block type="logic_compare" id="blk_cmp31">
                                                    <field name="OP">GT</field>
                                                    <value name="A">
                                                      <block type="variables_get" id="blk_get32">
                                                        <field name="VAR" id="var_2">連續達標</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <block type="variables_get" id="blk_get33">
                                                        <field name="VAR" id="var_3">最長達標</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <statement name="DO0">
                                                  <block type="variables_set_local" id="blk_set34">
                                                    <field name="VAR" id="var_3">最長達標</field>
                                                    <value name="VALUE">
                                                      <block type="variables_get" id="blk_get35">
                                                        <field name="VAR" id="var_2">連續達標</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </statement>
                                                <next>
                                                  <block type="controls_if" id="blk_if36">
                                                    <mutation else="1"></mutation>
                                                    <value name="IF0">
                                                      <block type="logic_compare" id="blk_cmp37">
                                                        <field name="OP">GT</field>
                                                        <value name="A">
                                                          <block type="variables_get" id="blk_get38">
                                                            <field name="VAR" id="var_7">步數</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <block type="variables_get" id="blk_get39">
                                                            <field name="VAR" id="var_6">前一天</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <statement name="DO0">
                                                      <block type="math_change" id="blk_chg40">
                                                        <field name="VAR" id="var_4">連續進步</field>
                                                        <value name="DELTA">
                                                          <shadow type="math_number" id="shd41">
                                                            <field name="NUM">1</field>
                                                          </shadow>
                                                        </value>
                                                      </block>
                                                    </statement>
                                                    <statement name="ELSE">
                                                      <block type="variables_set_local" id="blk_set42">
                                                        <field name="VAR" id="var_4">連續進步</field>
                                                        <value name="VALUE">
                                                          <block type="math_number" id="blk_num43">
                                                            <field name="NUM">0</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </statement>
                                                    <next>
                                                      <block type="controls_if" id="blk_if44">
                                                        <value name="IF0">
                                                          <block type="logic_compare" id="blk_cmp45">
                                                            <field name="OP">GT</field>
                                                            <value name="A">
                                                              <block type="variables_get" id="blk_get46">
                                                                <field name="VAR" id="var_4">連續進步</field>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <block type="variables_get" id="blk_get47">
                                                                <field name="VAR" id="var_5">最長進步</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <statement name="DO0">
                                                          <block type="variables_set_local" id="blk_set48">
                                                            <field name="VAR" id="var_5">最長進步</field>
                                                            <value name="VALUE">
                                                              <block type="variables_get" id="blk_get49">
                                                                <field name="VAR" id="var_4">連續進步</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </statement>
                                                        <next>
                                                          <block type="variables_set_local" id="blk_set50">
                                                            <field name="VAR" id="var_6">前一天</field>
                                                            <value name="VALUE">
                                                              <block type="variables_get" id="blk_get51">
                                                                <field name="VAR" id="var_7">步數</field>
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
                                </statement>
                                <next>
                                  <block type="javascript_data_output" id="blk_output52">
                                    <value name="TEXT">
                                      <shadow type="text" id="shd53">
                                        <field name="TEXT"></field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get54">
                                        <field name="VAR" id="var_3">最長達標</field>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="javascript_data_output" id="blk_output55">
                                        <value name="TEXT">
                                          <shadow type="text" id="shd56">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="variables_get" id="blk_get57">
                                            <field name="VAR" id="var_5">最長進步</field>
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
