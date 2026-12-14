window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">破損清單</variable>
    <variable id="var_2">階數</variable>
    <variable id="var_3">破損個數</variable>
    <variable id="var_4">前兩階走法</variable>
    <variable id="var_5">前一階走法</variable>
    <variable id="var_6">第幾階</variable>
    <variable id="var_7">清單位置</variable>
    <variable id="var_8">走法</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_2">階數</field>
        <value name="VALUE">
          <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
        </value>
        <next>
          <block type="javascript_data_input_scratch" id="blk_input5">
            <value name="TEXT">
              <shadow type="text_noquotes" id="shd6">
                <field name="TEXT"></field>
              </shadow>
            </value>
            <next>
              <block type="variables_set_local" id="blk_set8">
                <field name="VAR" id="var_3">破損個數</field>
                <value name="VALUE">
                  <block type="javascript_data_input_get_scratch" id="blk_answer7"></block>
                </value>
                <next>
                  <block type="variables_set_local" id="blk_set9">
                    <field name="VAR" id="var_1">破損清單</field>
                    <value name="VALUE">
                      <block type="lists_create_with" id="blk_lnew10">
                        <mutation items="0"></mutation>
                      </block>
                    </value>
                    <next>
                      <block type="controls_repeat_ext" id="blk_rep11">
                        <value name="TIMES">
                          <shadow type="math_number" id="shd12">
                            <field name="NUM">0</field>
                          </shadow>
                          <block type="variables_get" id="blk_get13">
                            <field name="VAR" id="var_3">破損個數</field>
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
                              <block type="lists_setIndex" id="blk_ladd16">
                                <mutation at="false"></mutation>
                                <field name="MODE">INSERT</field>
                                <field name="WHERE">LAST</field>
                                <value name="LIST">
                                  <block type="variables_get" id="blk_get17">
                                    <field name="VAR" id="var_1">破損清單</field>
                                  </block>
                                </value>
                                <value name="TO">
                                  <block type="javascript_data_input_get_scratch" id="blk_answer18"></block>
                                </value>
                              </block>
                            </next>
                          </block>
                        </statement>
                        <next>
                          <block type="variables_set_local" id="blk_set19">
                            <field name="VAR" id="var_4">前兩階走法</field>
                            <value name="VALUE">
                              <block type="math_number" id="blk_num20">
                                <field name="NUM">0</field>
                              </block>
                            </value>
                            <next>
                              <block type="variables_set_local" id="blk_set21">
                                <field name="VAR" id="var_5">前一階走法</field>
                                <value name="VALUE">
                                  <block type="math_number" id="blk_num22">
                                    <field name="NUM">1</field>
                                  </block>
                                </value>
                                <next>
                                  <block type="variables_set_local" id="blk_set23">
                                    <field name="VAR" id="var_6">第幾階</field>
                                    <value name="VALUE">
                                      <block type="math_number" id="blk_num24">
                                        <field name="NUM">1</field>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="variables_set_local" id="blk_set25">
                                        <field name="VAR" id="var_7">清單位置</field>
                                        <value name="VALUE">
                                          <block type="math_number" id="blk_num26">
                                            <field name="NUM">1</field>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="controls_whileUntil" id="blk_while27">
                                            <field name="MODE">WHILE</field>
                                            <value name="BOOL">
                                              <block type="logic_compare" id="blk_cmp28">
                                                <field name="OP">LTE</field>
                                                <value name="A">
                                                  <block type="variables_get" id="blk_get29">
                                                    <field name="VAR" id="var_6">第幾階</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="variables_get" id="blk_get30">
                                                    <field name="VAR" id="var_2">階數</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <statement name="DO">
                                              <block type="variables_set_local" id="blk_set31">
                                                <field name="VAR" id="var_8">走法</field>
                                                <value name="VALUE">
                                                  <block type="math_arithmetic" id="blk_arith32">
                                                    <field name="OP">ADD</field>
                                                    <value name="A">
                                                      <shadow type="math_number" id="shd33">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="variables_get" id="blk_get34">
                                                        <field name="VAR" id="var_5">前一階走法</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="math_number" id="shd35">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="variables_get" id="blk_get36">
                                                        <field name="VAR" id="var_4">前兩階走法</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <next>
                                                  <block type="controls_if" id="blk_if37">
                                                    <value name="IF0">
                                                      <block type="logic_compare" id="blk_cmp38">
                                                        <field name="OP">LTE</field>
                                                        <value name="A">
                                                          <block type="variables_get" id="blk_get39">
                                                            <field name="VAR" id="var_7">清單位置</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <block type="lists_length" id="blk_llen40">
                                                            <value name="VALUE">
                                                              <block type="variables_get" id="blk_get41">
                                                                <field name="VAR" id="var_1">破損清單</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <statement name="DO0">
                                                      <block type="controls_if" id="blk_if42">
                                                        <value name="IF0">
                                                          <block type="logic_compare" id="blk_cmp43">
                                                            <field name="OP">EQ</field>
                                                            <value name="A">
                                                              <block type="lists_getIndex" id="blk_lget44">
                                                                <mutation statement="false" at="true"></mutation>
                                                                <field name="MODE">GET</field>
                                                                <field name="WHERE">FROM_START</field>
                                                                <value name="VALUE">
                                                                  <block type="variables_get" id="blk_get45">
                                                                    <field name="VAR" id="var_1">破損清單</field>
                                                                  </block>
                                                                </value>
                                                                <value name="AT">
                                                                  <shadow type="math_number" id="shd46">
                                                                    <field name="NUM">0</field>
                                                                  </shadow>
                                                                  <block type="variables_get" id="blk_get47">
                                                                    <field name="VAR" id="var_7">清單位置</field>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <block type="variables_get" id="blk_get48">
                                                                <field name="VAR" id="var_6">第幾階</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <statement name="DO0">
                                                          <block type="variables_set_local" id="blk_set49">
                                                            <field name="VAR" id="var_8">走法</field>
                                                            <value name="VALUE">
                                                              <block type="math_number" id="blk_num50">
                                                                <field name="NUM">0</field>
                                                              </block>
                                                            </value>
                                                            <next>
                                                              <block type="math_change" id="blk_chg51">
                                                                <field name="VAR" id="var_7">清單位置</field>
                                                                <value name="DELTA">
                                                                  <shadow type="math_number" id="shd52">
                                                                    <field name="NUM">1</field>
                                                                  </shadow>
                                                                </value>
                                                              </block>
                                                            </next>
                                                          </block>
                                                        </statement>
                                                      </block>
                                                    </statement>
                                                    <next>
                                                      <block type="variables_set_local" id="blk_set53">
                                                        <field name="VAR" id="var_4">前兩階走法</field>
                                                        <value name="VALUE">
                                                          <block type="variables_get" id="blk_get54">
                                                            <field name="VAR" id="var_5">前一階走法</field>
                                                          </block>
                                                        </value>
                                                        <next>
                                                          <block type="variables_set_local" id="blk_set55">
                                                            <field name="VAR" id="var_5">前一階走法</field>
                                                            <value name="VALUE">
                                                              <block type="variables_get" id="blk_get56">
                                                                <field name="VAR" id="var_8">走法</field>
                                                              </block>
                                                            </value>
                                                            <next>
                                                              <block type="math_change" id="blk_chg57">
                                                                <field name="VAR" id="var_6">第幾階</field>
                                                                <value name="DELTA">
                                                                  <shadow type="math_number" id="shd58">
                                                                    <field name="NUM">1</field>
                                                                  </shadow>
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
                                            </statement>
                                            <next>
                                              <block type="javascript_data_output" id="blk_output59">
                                                <value name="TEXT">
                                                  <shadow type="text" id="shd60">
                                                    <field name="TEXT"></field>
                                                  </shadow>
                                                  <block type="variables_get" id="blk_get61">
                                                    <field name="VAR" id="var_5">前一階走法</field>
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
        </next>
      </block>
    </next>
  </block>
</xml>
`;
