window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">L</variable>
    <variable id="var_2">R</variable>
    <variable id="var_3">個數</variable>
    <variable id="var_4">最大迴文數</variable>
    <variable id="var_5">i</variable>
    <variable id="var_6">剩下</variable>
    <variable id="var_7">反轉數</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">L</field>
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
                <field name="VAR" id="var_2">R</field>
                <value name="VALUE">
                  <block type="javascript_data_input_get_scratch" id="blk_answer7"></block>
                </value>
                <next>
                  <block type="variables_set_local" id="blk_set9">
                    <field name="VAR" id="var_3">個數</field>
                    <value name="VALUE">
                      <block type="math_number" id="blk_num10">
                        <field name="NUM">0</field>
                      </block>
                    </value>
                    <next>
                      <block type="variables_set_local" id="blk_set11">
                        <field name="VAR" id="var_4">最大迴文數</field>
                        <value name="VALUE">
                          <block type="math_number" id="blk_num12">
                            <field name="NUM">0</field>
                          </block>
                        </value>
                        <next>
                          <block type="variables_set_local" id="blk_set13">
                            <field name="VAR" id="var_5">i</field>
                            <value name="VALUE">
                              <block type="variables_get" id="blk_get14">
                                <field name="VAR" id="var_1">L</field>
                              </block>
                            </value>
                            <next>
                              <block type="controls_whileUntil" id="blk_while15">
                                <field name="MODE">WHILE</field>
                                <value name="BOOL">
                                  <block type="logic_compare" id="blk_cmp16">
                                    <field name="OP">LTE</field>
                                    <value name="A">
                                      <block type="variables_get" id="blk_get17">
                                        <field name="VAR" id="var_5">i</field>
                                      </block>
                                    </value>
                                    <value name="B">
                                      <block type="variables_get" id="blk_get18">
                                        <field name="VAR" id="var_2">R</field>
                                      </block>
                                    </value>
                                  </block>
                                </value>
                                <statement name="DO">
                                  <block type="variables_set_local" id="blk_set19">
                                    <field name="VAR" id="var_6">剩下</field>
                                    <value name="VALUE">
                                      <block type="variables_get" id="blk_get20">
                                        <field name="VAR" id="var_5">i</field>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="variables_set_local" id="blk_set21">
                                        <field name="VAR" id="var_7">反轉數</field>
                                        <value name="VALUE">
                                          <block type="math_number" id="blk_num22">
                                            <field name="NUM">0</field>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="controls_whileUntil" id="blk_while23">
                                            <field name="MODE">WHILE</field>
                                            <value name="BOOL">
                                              <block type="logic_compare" id="blk_cmp24">
                                                <field name="OP">GT</field>
                                                <value name="A">
                                                  <block type="variables_get" id="blk_get25">
                                                    <field name="VAR" id="var_6">剩下</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="math_number" id="blk_num26">
                                                    <field name="NUM">0</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <statement name="DO">
                                              <block type="variables_set_local" id="blk_set27">
                                                <field name="VAR" id="var_7">反轉數</field>
                                                <value name="VALUE">
                                                  <block type="math_arithmetic" id="blk_arith28">
                                                    <field name="OP">ADD</field>
                                                    <value name="A">
                                                      <shadow type="math_number" id="shd29">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="math_arithmetic" id="blk_arith30">
                                                        <field name="OP">MULTIPLY</field>
                                                        <value name="A">
                                                          <shadow type="math_number" id="shd31">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="variables_get" id="blk_get32">
                                                            <field name="VAR" id="var_7">反轉數</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <shadow type="math_number" id="shd33">
                                                            <field name="NUM">10</field>
                                                          </shadow>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="math_number" id="shd34">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="math_modulo" id="blk_mod35">
                                                        <value name="DIVIDEND">
                                                          <shadow type="math_number" id="shd36">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="variables_get" id="blk_get37">
                                                            <field name="VAR" id="var_6">剩下</field>
                                                          </block>
                                                        </value>
                                                        <value name="DIVISOR">
                                                          <shadow type="math_number" id="shd38">
                                                            <field name="NUM">10</field>
                                                          </shadow>
                                                        </value>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <next>
                                                  <block type="variables_set_local" id="blk_set39">
                                                    <field name="VAR" id="var_6">剩下</field>
                                                    <value name="VALUE">
                                                      <block type="math_round" id="blk_round40">
                                                        <field name="OP">ROUNDDOWN</field>
                                                        <value name="NUM">
                                                          <shadow type="math_number" id="shd41">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="math_arithmetic" id="blk_arith42">
                                                            <field name="OP">DIVIDE</field>
                                                            <value name="A">
                                                              <shadow type="math_number" id="shd43">
                                                                <field name="NUM">0</field>
                                                              </shadow>
                                                              <block type="variables_get" id="blk_get44">
                                                                <field name="VAR" id="var_6">剩下</field>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <shadow type="math_number" id="shd45">
                                                                <field name="NUM">10</field>
                                                              </shadow>
                                                            </value>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </next>
                                              </block>
                                            </statement>
                                            <next>
                                              <block type="controls_if" id="blk_if46">
                                                <value name="IF0">
                                                  <block type="logic_compare" id="blk_cmp47">
                                                    <field name="OP">EQ</field>
                                                    <value name="A">
                                                      <block type="variables_get" id="blk_get48">
                                                        <field name="VAR" id="var_7">反轉數</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <block type="variables_get" id="blk_get49">
                                                        <field name="VAR" id="var_5">i</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <statement name="DO0">
                                                  <block type="math_change" id="blk_chg50">
                                                    <field name="VAR" id="var_3">個數</field>
                                                    <value name="DELTA">
                                                      <shadow type="math_number" id="shd51">
                                                        <field name="NUM">1</field>
                                                      </shadow>
                                                    </value>
                                                    <next>
                                                      <block type="variables_set_local" id="blk_set52">
                                                        <field name="VAR" id="var_4">最大迴文數</field>
                                                        <value name="VALUE">
                                                          <block type="variables_get" id="blk_get53">
                                                            <field name="VAR" id="var_5">i</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </next>
                                                  </block>
                                                </statement>
                                                <next>
                                                  <block type="math_change" id="blk_chg54">
                                                    <field name="VAR" id="var_5">i</field>
                                                    <value name="DELTA">
                                                      <shadow type="math_number" id="shd55">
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
                                  <block type="javascript_data_output" id="blk_output56">
                                    <value name="TEXT">
                                      <shadow type="text" id="shd57">
                                        <field name="TEXT"></field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get58">
                                        <field name="VAR" id="var_3">個數</field>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="javascript_data_output" id="blk_output59">
                                        <value name="TEXT">
                                          <shadow type="text" id="shd60">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="variables_get" id="blk_get61">
                                            <field name="VAR" id="var_4">最大迴文數</field>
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
