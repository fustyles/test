window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">人數</variable>
    <variable id="var_2">第一名分數</variable>
    <variable id="var_3">第一名座號</variable>
    <variable id="var_4">第二名分數</variable>
    <variable id="var_5">第二名座號</variable>
    <variable id="var_6">座號</variable>
    <variable id="var_7">上次成績</variable>
    <variable id="var_8">這次成績</variable>
    <variable id="var_9">進步分數</variable>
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
            <field name="VAR" id="var_2">第一名分數</field>
            <value name="VALUE">
              <block type="math_number" id="blk_num6">
                <field name="NUM">-999</field>
              </block>
            </value>
            <next>
              <block type="variables_set_local" id="blk_set7">
                <field name="VAR" id="var_3">第一名座號</field>
                <value name="VALUE">
                  <block type="math_number" id="blk_num8">
                    <field name="NUM">0</field>
                  </block>
                </value>
                <next>
                  <block type="variables_set_local" id="blk_set9">
                    <field name="VAR" id="var_4">第二名分數</field>
                    <value name="VALUE">
                      <block type="math_number" id="blk_num10">
                        <field name="NUM">-999</field>
                      </block>
                    </value>
                    <next>
                      <block type="variables_set_local" id="blk_set11">
                        <field name="VAR" id="var_5">第二名座號</field>
                        <value name="VALUE">
                          <block type="math_number" id="blk_num12">
                            <field name="NUM">0</field>
                          </block>
                        </value>
                        <next>
                          <block type="variables_set_local" id="blk_set13">
                            <field name="VAR" id="var_6">座號</field>
                            <value name="VALUE">
                              <block type="math_number" id="blk_num14">
                                <field name="NUM">0</field>
                              </block>
                            </value>
                            <next>
                              <block type="controls_repeat_ext" id="blk_rep15">
                                <value name="TIMES">
                                  <shadow type="math_number" id="shd16">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get17">
                                    <field name="VAR" id="var_1">人數</field>
                                  </block>
                                </value>
                                <statement name="DO">
                                  <block type="math_change" id="blk_chg18">
                                    <field name="VAR" id="var_6">座號</field>
                                    <value name="DELTA">
                                      <shadow type="math_number" id="shd19">
                                        <field name="NUM">1</field>
                                      </shadow>
                                    </value>
                                    <next>
                                      <block type="javascript_data_input_scratch" id="blk_input20">
                                        <value name="TEXT">
                                          <shadow type="text_noquotes" id="shd21">
                                            <field name="TEXT"></field>
                                          </shadow>
                                        </value>
                                        <next>
                                          <block type="variables_set_local" id="blk_set23">
                                            <field name="VAR" id="var_7">上次成績</field>
                                            <value name="VALUE">
                                              <block type="javascript_data_input_get_scratch" id="blk_answer22"></block>
                                            </value>
                                            <next>
                                              <block type="javascript_data_input_scratch" id="blk_input24">
                                                <value name="TEXT">
                                                  <shadow type="text_noquotes" id="shd25">
                                                    <field name="TEXT"></field>
                                                  </shadow>
                                                </value>
                                                <next>
                                                  <block type="variables_set_local" id="blk_set27">
                                                    <field name="VAR" id="var_8">這次成績</field>
                                                    <value name="VALUE">
                                                      <block type="javascript_data_input_get_scratch" id="blk_answer26"></block>
                                                    </value>
                                                    <next>
                                                      <block type="variables_set_local" id="blk_set28">
                                                        <field name="VAR" id="var_9">進步分數</field>
                                                        <value name="VALUE">
                                                          <block type="math_arithmetic" id="blk_arith29">
                                                            <field name="OP">MINUS</field>
                                                            <value name="A">
                                                              <shadow type="math_number" id="shd30">
                                                                <field name="NUM">0</field>
                                                              </shadow>
                                                              <block type="variables_get" id="blk_get31">
                                                                <field name="VAR" id="var_8">這次成績</field>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <shadow type="math_number" id="shd32">
                                                                <field name="NUM">0</field>
                                                              </shadow>
                                                              <block type="variables_get" id="blk_get33">
                                                                <field name="VAR" id="var_7">上次成績</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <next>
                                                          <block type="controls_if" id="blk_if34">
                                                            <mutation elseif="1"></mutation>
                                                            <value name="IF0">
                                                              <block type="logic_compare" id="blk_cmp35">
                                                                <field name="OP">GT</field>
                                                                <value name="A">
                                                                  <block type="variables_get" id="blk_get36">
                                                                    <field name="VAR" id="var_9">進步分數</field>
                                                                  </block>
                                                                </value>
                                                                <value name="B">
                                                                  <block type="variables_get" id="blk_get37">
                                                                    <field name="VAR" id="var_2">第一名分數</field>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </value>
                                                            <statement name="DO0">
                                                              <block type="variables_set_local" id="blk_set38">
                                                                <field name="VAR" id="var_4">第二名分數</field>
                                                                <value name="VALUE">
                                                                  <block type="variables_get" id="blk_get39">
                                                                    <field name="VAR" id="var_2">第一名分數</field>
                                                                  </block>
                                                                </value>
                                                                <next>
                                                                  <block type="variables_set_local" id="blk_set40">
                                                                    <field name="VAR" id="var_5">第二名座號</field>
                                                                    <value name="VALUE">
                                                                      <block type="variables_get" id="blk_get41">
                                                                        <field name="VAR" id="var_3">第一名座號</field>
                                                                      </block>
                                                                    </value>
                                                                    <next>
                                                                      <block type="variables_set_local" id="blk_set42">
                                                                        <field name="VAR" id="var_2">第一名分數</field>
                                                                        <value name="VALUE">
                                                                          <block type="variables_get" id="blk_get43">
                                                                            <field name="VAR" id="var_9">進步分數</field>
                                                                          </block>
                                                                        </value>
                                                                        <next>
                                                                          <block type="variables_set_local" id="blk_set44">
                                                                            <field name="VAR" id="var_3">第一名座號</field>
                                                                            <value name="VALUE">
                                                                              <block type="variables_get" id="blk_get45">
                                                                                <field name="VAR" id="var_6">座號</field>
                                                                              </block>
                                                                            </value>
                                                                          </block>
                                                                        </next>
                                                                      </block>
                                                                    </next>
                                                                  </block>
                                                                </next>
                                                              </block>
                                                            </statement>
                                                            <value name="IF1">
                                                              <block type="logic_compare" id="blk_cmp46">
                                                                <field name="OP">GT</field>
                                                                <value name="A">
                                                                  <block type="variables_get" id="blk_get47">
                                                                    <field name="VAR" id="var_9">進步分數</field>
                                                                  </block>
                                                                </value>
                                                                <value name="B">
                                                                  <block type="variables_get" id="blk_get48">
                                                                    <field name="VAR" id="var_4">第二名分數</field>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </value>
                                                            <statement name="DO1">
                                                              <block type="variables_set_local" id="blk_set49">
                                                                <field name="VAR" id="var_4">第二名分數</field>
                                                                <value name="VALUE">
                                                                  <block type="variables_get" id="blk_get50">
                                                                    <field name="VAR" id="var_9">進步分數</field>
                                                                  </block>
                                                                </value>
                                                                <next>
                                                                  <block type="variables_set_local" id="blk_set51">
                                                                    <field name="VAR" id="var_5">第二名座號</field>
                                                                    <value name="VALUE">
                                                                      <block type="variables_get" id="blk_get52">
                                                                        <field name="VAR" id="var_6">座號</field>
                                                                      </block>
                                                                    </value>
                                                                  </block>
                                                                </next>
                                                              </block>
                                                            </statement>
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
                                  <block type="javascript_data_output" id="blk_output53">
                                    <value name="TEXT">
                                      <shadow type="text" id="shd54">
                                        <field name="TEXT"></field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get55">
                                        <field name="VAR" id="var_3">第一名座號</field>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="javascript_data_output" id="blk_output56">
                                        <value name="TEXT">
                                          <shadow type="text" id="shd57">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="variables_get" id="blk_get58">
                                            <field name="VAR" id="var_5">第二名座號</field>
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
