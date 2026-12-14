window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">L</variable>
    <variable type="other" id="var_2">R</variable>
    <variable type="other" id="var_3">個數</variable>
    <variable type="other" id="var_4">最大迴文數</variable>
    <variable type="other" id="var_5">i</variable>
    <variable type="other" id="var_6">剩下</variable>
    <variable type="other" id="var_7">反轉數</variable>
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
            <field name="VAR" id="var_1" variabletype="other">L</field>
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
                    <field name="VAR" id="var_2" variabletype="other">R</field>
                    <value name="VALUE">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT">0</field>
                      </shadow>
                      <block type="javascript_data_input_get_scratch" id="blk_answer8"></block>
                    </value>
                    <next>
                      <block type="variables_set_other" id="blk_set11">
                        <field name="VAR" id="var_3" variabletype="other">個數</field>
                        <value name="VALUE">
                          <shadow type="text_noquotes" id="shd12">
                            <field name="TEXT">0</field>
                          </shadow>
                        </value>
                        <next>
                          <block type="variables_set_other" id="blk_set13">
                            <field name="VAR" id="var_4" variabletype="other">最大迴文數</field>
                            <value name="VALUE">
                              <shadow type="text_noquotes" id="shd14">
                                <field name="TEXT">0</field>
                              </shadow>
                            </value>
                            <next>
                              <block type="variables_set_other" id="blk_set15">
                                <field name="VAR" id="var_5" variabletype="other">i</field>
                                <value name="VALUE">
                                  <shadow type="text_noquotes" id="shd16">
                                    <field name="TEXT">0</field>
                                  </shadow>
                                  <block type="variables_get_other" id="blk_get17">
                                    <field name="VAR" id="var_1" variabletype="other">L</field>
                                  </block>
                                </value>
                                <next>
                                  <block type="controls_whileUntil_scratch" id="blk_while18">
                                    <field name="MODE">WHILE</field>
                                    <value name="BOOL">
                                      <block type="logic_compare" id="blk_cmp19">
                                        <field name="OP">LTE</field>
                                        <value name="A">
                                          <shadow type="text_noquotes" id="shd20">
                                            <field name="TEXT">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get21">
                                            <field name="VAR" id="var_5" variabletype="other">i</field>
                                          </block>
                                        </value>
                                        <value name="B">
                                          <shadow type="text_noquotes" id="shd22">
                                            <field name="TEXT">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get23">
                                            <field name="VAR" id="var_2" variabletype="other">R</field>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                    <statement name="DO">
                                      <block type="variables_set_other" id="blk_set24">
                                        <field name="VAR" id="var_6" variabletype="other">剩下</field>
                                        <value name="VALUE">
                                          <shadow type="text_noquotes" id="shd25">
                                            <field name="TEXT">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get26">
                                            <field name="VAR" id="var_5" variabletype="other">i</field>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="variables_set_other" id="blk_set27">
                                            <field name="VAR" id="var_7" variabletype="other">反轉數</field>
                                            <value name="VALUE">
                                              <shadow type="text_noquotes" id="shd28">
                                                <field name="TEXT">0</field>
                                              </shadow>
                                            </value>
                                            <next>
                                              <block type="controls_whileUntil_scratch" id="blk_while29">
                                                <field name="MODE">WHILE</field>
                                                <value name="BOOL">
                                                  <block type="logic_compare" id="blk_cmp30">
                                                    <field name="OP">GT</field>
                                                    <value name="A">
                                                      <shadow type="text_noquotes" id="shd31">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get32">
                                                        <field name="VAR" id="var_6" variabletype="other">剩下</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="text_noquotes" id="shd33">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                    </value>
                                                  </block>
                                                </value>
                                                <statement name="DO">
                                                  <block type="variables_set_other" id="blk_set34">
                                                    <field name="VAR" id="var_7" variabletype="other">反轉數</field>
                                                    <value name="VALUE">
                                                      <shadow type="text_noquotes" id="shd35">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                      <block type="math_arithmetic" id="blk_arith36">
                                                        <field name="OP">ADD</field>
                                                        <value name="A">
                                                          <shadow type="math_number" id="shd37">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="math_arithmetic" id="blk_arith38">
                                                            <field name="OP">MULTIPLY</field>
                                                            <value name="A">
                                                              <shadow type="math_number" id="shd39">
                                                                <field name="NUM">0</field>
                                                              </shadow>
                                                              <block type="variables_get_other" id="blk_get40">
                                                                <field name="VAR" id="var_7" variabletype="other">反轉數</field>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <shadow type="math_number" id="shd41">
                                                                <field name="NUM">10</field>
                                                              </shadow>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <shadow type="math_number" id="shd42">
                                                            <field name="NUM">0</field>
                                                          </shadow>
                                                          <block type="math_modulo" id="blk_mod43">
                                                            <value name="DIVIDEND">
                                                              <shadow type="math_number" id="shd44">
                                                                <field name="NUM">0</field>
                                                              </shadow>
                                                              <block type="variables_get_other" id="blk_get45">
                                                                <field name="VAR" id="var_6" variabletype="other">剩下</field>
                                                              </block>
                                                            </value>
                                                            <value name="DIVISOR">
                                                              <shadow type="math_number" id="shd46">
                                                                <field name="NUM">10</field>
                                                              </shadow>
                                                            </value>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <next>
                                                      <block type="variables_set_other" id="blk_set47">
                                                        <field name="VAR" id="var_6" variabletype="other">剩下</field>
                                                        <value name="VALUE">
                                                          <shadow type="text_noquotes" id="shd48">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="math_round" id="blk_round49">
                                                            <field name="OP">ROUNDDOWN</field>
                                                            <value name="NUM">
                                                              <shadow type="math_number" id="shd50">
                                                                <field name="NUM">0</field>
                                                              </shadow>
                                                              <block type="math_arithmetic" id="blk_arith51">
                                                                <field name="OP">DIVIDE</field>
                                                                <value name="A">
                                                                  <shadow type="math_number" id="shd52">
                                                                    <field name="NUM">0</field>
                                                                  </shadow>
                                                                  <block type="variables_get_other" id="blk_get53">
                                                                    <field name="VAR" id="var_6" variabletype="other">剩下</field>
                                                                  </block>
                                                                </value>
                                                                <value name="B">
                                                                  <shadow type="math_number" id="shd54">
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
                                                  <block type="controls_if_1_scratch" id="blk_if55">
                                                    <value name="condition">
                                                      <block type="logic_compare" id="blk_cmp56">
                                                        <field name="OP">EQ</field>
                                                        <value name="A">
                                                          <shadow type="text_noquotes" id="shd57">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get58">
                                                            <field name="VAR" id="var_7" variabletype="other">反轉數</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <shadow type="text_noquotes" id="shd59">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get60">
                                                            <field name="VAR" id="var_5" variabletype="other">i</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <statement name="statement_if">
                                                      <block type="math_change_other" id="blk_chg61">
                                                        <field name="VAR" id="var_3" variabletype="other">個數</field>
                                                        <value name="DELTA">
                                                          <shadow type="math_number" id="shd62">
                                                            <field name="NUM">1</field>
                                                          </shadow>
                                                        </value>
                                                        <next>
                                                          <block type="variables_set_other" id="blk_set63">
                                                            <field name="VAR" id="var_4" variabletype="other">最大迴文數</field>
                                                            <value name="VALUE">
                                                              <shadow type="text_noquotes" id="shd64">
                                                                <field name="TEXT">0</field>
                                                              </shadow>
                                                              <block type="variables_get_other" id="blk_get65">
                                                                <field name="VAR" id="var_5" variabletype="other">i</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </next>
                                                      </block>
                                                    </statement>
                                                    <next>
                                                      <block type="math_change_other" id="blk_chg66">
                                                        <field name="VAR" id="var_5" variabletype="other">i</field>
                                                        <value name="DELTA">
                                                          <shadow type="math_number" id="shd67">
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
                                      <block type="javascript_data_output_scratch" id="blk_output68">
                                        <value name="TEXT">
                                          <shadow type="text_noquotes" id="shd69">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get70">
                                            <field name="VAR" id="var_3" variabletype="other">個數</field>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="javascript_data_output_scratch" id="blk_output71">
                                            <value name="TEXT">
                                              <shadow type="text_noquotes" id="shd72">
                                                <field name="TEXT"></field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get73">
                                                <field name="VAR" id="var_4" variabletype="other">最大迴文數</field>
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
</xml>
`;
