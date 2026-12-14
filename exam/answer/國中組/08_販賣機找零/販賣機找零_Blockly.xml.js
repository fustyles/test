window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">價錢</variable>
    <variable id="var_2">付的錢</variable>
    <variable id="var_3">找零</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">價錢</field>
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
                <field name="VAR" id="var_2">付的錢</field>
                <value name="VALUE">
                  <block type="javascript_data_input_get_scratch" id="blk_answer7"></block>
                </value>
                <next>
                  <block type="controls_if" id="blk_if9">
                    <mutation else="1"></mutation>
                    <value name="IF0">
                      <block type="logic_compare" id="blk_cmp10">
                        <field name="OP">LT</field>
                        <value name="A">
                          <block type="variables_get" id="blk_get11">
                            <field name="VAR" id="var_2">付的錢</field>
                          </block>
                        </value>
                        <value name="B">
                          <block type="variables_get" id="blk_get12">
                            <field name="VAR" id="var_1">價錢</field>
                          </block>
                        </value>
                      </block>
                    </value>
                    <statement name="DO0">
                      <block type="javascript_data_output" id="blk_output13">
                        <value name="TEXT">
                          <shadow type="text" id="shd14">
                            <field name="TEXT"></field>
                          </shadow>
                          <block type="text" id="blk_text15">
                            <field name="TEXT">金額不足</field>
                          </block>
                        </value>
                      </block>
                    </statement>
                    <statement name="ELSE">
                      <block type="variables_set_local" id="blk_set16">
                        <field name="VAR" id="var_3">找零</field>
                        <value name="VALUE">
                          <block type="math_arithmetic" id="blk_arith17">
                            <field name="OP">MINUS</field>
                            <value name="A">
                              <shadow type="math_number" id="shd18">
                                <field name="NUM">0</field>
                              </shadow>
                              <block type="variables_get" id="blk_get19">
                                <field name="VAR" id="var_2">付的錢</field>
                              </block>
                            </value>
                            <value name="B">
                              <shadow type="math_number" id="shd20">
                                <field name="NUM">0</field>
                              </shadow>
                              <block type="variables_get" id="blk_get21">
                                <field name="VAR" id="var_1">價錢</field>
                              </block>
                            </value>
                          </block>
                        </value>
                        <next>
                          <block type="javascript_data_output" id="blk_output22">
                            <value name="TEXT">
                              <shadow type="text" id="shd23">
                                <field name="TEXT"></field>
                              </shadow>
                              <block type="math_round" id="blk_round24">
                                <field name="OP">ROUNDDOWN</field>
                                <value name="NUM">
                                  <shadow type="math_number" id="shd25">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="math_arithmetic" id="blk_arith26">
                                    <field name="OP">DIVIDE</field>
                                    <value name="A">
                                      <shadow type="math_number" id="shd27">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get28">
                                        <field name="VAR" id="var_3">找零</field>
                                      </block>
                                    </value>
                                    <value name="B">
                                      <shadow type="math_number" id="shd29">
                                        <field name="NUM">50</field>
                                      </shadow>
                                    </value>
                                  </block>
                                </value>
                              </block>
                            </value>
                            <next>
                              <block type="variables_set_local" id="blk_set30">
                                <field name="VAR" id="var_3">找零</field>
                                <value name="VALUE">
                                  <block type="math_modulo" id="blk_mod31">
                                    <value name="DIVIDEND">
                                      <shadow type="math_number" id="shd32">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get33">
                                        <field name="VAR" id="var_3">找零</field>
                                      </block>
                                    </value>
                                    <value name="DIVISOR">
                                      <shadow type="math_number" id="shd34">
                                        <field name="NUM">50</field>
                                      </shadow>
                                    </value>
                                  </block>
                                </value>
                                <next>
                                  <block type="javascript_data_output" id="blk_output35">
                                    <value name="TEXT">
                                      <shadow type="text" id="shd36">
                                        <field name="TEXT"></field>
                                      </shadow>
                                      <block type="math_round" id="blk_round37">
                                        <field name="OP">ROUNDDOWN</field>
                                        <value name="NUM">
                                          <shadow type="math_number" id="shd38">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="math_arithmetic" id="blk_arith39">
                                            <field name="OP">DIVIDE</field>
                                            <value name="A">
                                              <shadow type="math_number" id="shd40">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="variables_get" id="blk_get41">
                                                <field name="VAR" id="var_3">找零</field>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <shadow type="math_number" id="shd42">
                                                <field name="NUM">10</field>
                                              </shadow>
                                            </value>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="variables_set_local" id="blk_set43">
                                        <field name="VAR" id="var_3">找零</field>
                                        <value name="VALUE">
                                          <block type="math_modulo" id="blk_mod44">
                                            <value name="DIVIDEND">
                                              <shadow type="math_number" id="shd45">
                                                <field name="NUM">0</field>
                                              </shadow>
                                              <block type="variables_get" id="blk_get46">
                                                <field name="VAR" id="var_3">找零</field>
                                              </block>
                                            </value>
                                            <value name="DIVISOR">
                                              <shadow type="math_number" id="shd47">
                                                <field name="NUM">10</field>
                                              </shadow>
                                            </value>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="javascript_data_output" id="blk_output48">
                                            <value name="TEXT">
                                              <shadow type="text" id="shd49">
                                                <field name="TEXT"></field>
                                              </shadow>
                                              <block type="math_round" id="blk_round50">
                                                <field name="OP">ROUNDDOWN</field>
                                                <value name="NUM">
                                                  <shadow type="math_number" id="shd51">
                                                    <field name="NUM">0</field>
                                                  </shadow>
                                                  <block type="math_arithmetic" id="blk_arith52">
                                                    <field name="OP">DIVIDE</field>
                                                    <value name="A">
                                                      <shadow type="math_number" id="shd53">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="variables_get" id="blk_get54">
                                                        <field name="VAR" id="var_3">找零</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="math_number" id="shd55">
                                                        <field name="NUM">5</field>
                                                      </shadow>
                                                    </value>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <next>
                                              <block type="variables_set_local" id="blk_set56">
                                                <field name="VAR" id="var_3">找零</field>
                                                <value name="VALUE">
                                                  <block type="math_modulo" id="blk_mod57">
                                                    <value name="DIVIDEND">
                                                      <shadow type="math_number" id="shd58">
                                                        <field name="NUM">0</field>
                                                      </shadow>
                                                      <block type="variables_get" id="blk_get59">
                                                        <field name="VAR" id="var_3">找零</field>
                                                      </block>
                                                    </value>
                                                    <value name="DIVISOR">
                                                      <shadow type="math_number" id="shd60">
                                                        <field name="NUM">5</field>
                                                      </shadow>
                                                    </value>
                                                  </block>
                                                </value>
                                                <next>
                                                  <block type="javascript_data_output" id="blk_output61">
                                                    <value name="TEXT">
                                                      <shadow type="text" id="shd62">
                                                        <field name="TEXT"></field>
                                                      </shadow>
                                                      <block type="variables_get" id="blk_get63">
                                                        <field name="VAR" id="var_3">找零</field>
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
</xml>
`;
