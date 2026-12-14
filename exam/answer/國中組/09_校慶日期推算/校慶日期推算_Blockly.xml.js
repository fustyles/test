window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">年</variable>
    <variable id="var_2">月</variable>
    <variable id="var_3">日</variable>
    <variable id="var_4">天數</variable>
    <variable id="var_5">當月天數</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">年</field>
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
                <field name="VAR" id="var_2">月</field>
                <value name="VALUE">
                  <block type="javascript_data_input_get_scratch" id="blk_answer7"></block>
                </value>
                <next>
                  <block type="javascript_data_input_scratch" id="blk_input9">
                    <value name="TEXT">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT"></field>
                      </shadow>
                    </value>
                    <next>
                      <block type="variables_set_local" id="blk_set12">
                        <field name="VAR" id="var_3">日</field>
                        <value name="VALUE">
                          <block type="javascript_data_input_get_scratch" id="blk_answer11"></block>
                        </value>
                        <next>
                          <block type="javascript_data_input_scratch" id="blk_input13">
                            <value name="TEXT">
                              <shadow type="text_noquotes" id="shd14">
                                <field name="TEXT"></field>
                              </shadow>
                            </value>
                            <next>
                              <block type="variables_set_local" id="blk_set16">
                                <field name="VAR" id="var_4">天數</field>
                                <value name="VALUE">
                                  <block type="javascript_data_input_get_scratch" id="blk_answer15"></block>
                                </value>
                                <next>
                                  <block type="controls_whileUntil" id="blk_while17">
                                    <field name="MODE">WHILE</field>
                                    <value name="BOOL">
                                      <block type="logic_compare" id="blk_cmp18">
                                        <field name="OP">GT</field>
                                        <value name="A">
                                          <block type="variables_get" id="blk_get19">
                                            <field name="VAR" id="var_4">天數</field>
                                          </block>
                                        </value>
                                        <value name="B">
                                          <block type="math_number" id="blk_num20">
                                            <field name="NUM">0</field>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                    <statement name="DO">
                                      <block type="math_change" id="blk_chg21">
                                        <field name="VAR" id="var_4">天數</field>
                                        <value name="DELTA">
                                          <shadow type="math_number" id="shd22">
                                            <field name="NUM">-1</field>
                                          </shadow>
                                        </value>
                                        <next>
                                          <block type="math_change" id="blk_chg23">
                                            <field name="VAR" id="var_3">日</field>
                                            <value name="DELTA">
                                              <shadow type="math_number" id="shd24">
                                                <field name="NUM">1</field>
                                              </shadow>
                                            </value>
                                            <next>
                                              <block type="controls_if" id="blk_if25">
                                                <mutation elseif="1" else="1"></mutation>
                                                <value name="IF0">
                                                  <block type="logic_compare" id="blk_cmp26">
                                                    <field name="OP">EQ</field>
                                                    <value name="A">
                                                      <block type="variables_get" id="blk_get27">
                                                        <field name="VAR" id="var_2">月</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <block type="math_number" id="blk_num28">
                                                        <field name="NUM">2</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <statement name="DO0">
                                                  <block type="controls_if" id="blk_if29">
                                                    <mutation else="1"></mutation>
                                                    <value name="IF0">
                                                      <block type="logic_operation" id="blk_logic30">
                                                        <field name="OP">OR</field>
                                                        <value name="A">
                                                          <block type="logic_operation" id="blk_logic31">
                                                            <field name="OP">AND</field>
                                                            <value name="A">
                                                              <block type="logic_compare" id="blk_cmp32">
                                                                <field name="OP">EQ</field>
                                                                <value name="A">
                                                                  <block type="math_modulo" id="blk_mod33">
                                                                    <value name="DIVIDEND">
                                                                      <shadow type="math_number" id="shd34">
                                                                        <field name="NUM">0</field>
                                                                      </shadow>
                                                                      <block type="variables_get" id="blk_get35">
                                                                        <field name="VAR" id="var_1">年</field>
                                                                      </block>
                                                                    </value>
                                                                    <value name="DIVISOR">
                                                                      <shadow type="math_number" id="shd36">
                                                                        <field name="NUM">4</field>
                                                                      </shadow>
                                                                    </value>
                                                                  </block>
                                                                </value>
                                                                <value name="B">
                                                                  <block type="math_number" id="blk_num37">
                                                                    <field name="NUM">0</field>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <block type="logic_compare" id="blk_cmp38">
                                                                <field name="OP">NEQ</field>
                                                                <value name="A">
                                                                  <block type="math_modulo" id="blk_mod39">
                                                                    <value name="DIVIDEND">
                                                                      <shadow type="math_number" id="shd40">
                                                                        <field name="NUM">0</field>
                                                                      </shadow>
                                                                      <block type="variables_get" id="blk_get41">
                                                                        <field name="VAR" id="var_1">年</field>
                                                                      </block>
                                                                    </value>
                                                                    <value name="DIVISOR">
                                                                      <shadow type="math_number" id="shd42">
                                                                        <field name="NUM">100</field>
                                                                      </shadow>
                                                                    </value>
                                                                  </block>
                                                                </value>
                                                                <value name="B">
                                                                  <block type="math_number" id="blk_num43">
                                                                    <field name="NUM">0</field>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <block type="logic_compare" id="blk_cmp44">
                                                            <field name="OP">EQ</field>
                                                            <value name="A">
                                                              <block type="math_modulo" id="blk_mod45">
                                                                <value name="DIVIDEND">
                                                                  <shadow type="math_number" id="shd46">
                                                                    <field name="NUM">0</field>
                                                                  </shadow>
                                                                  <block type="variables_get" id="blk_get47">
                                                                    <field name="VAR" id="var_1">年</field>
                                                                  </block>
                                                                </value>
                                                                <value name="DIVISOR">
                                                                  <shadow type="math_number" id="shd48">
                                                                    <field name="NUM">400</field>
                                                                  </shadow>
                                                                </value>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <block type="math_number" id="blk_num49">
                                                                <field name="NUM">0</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <statement name="DO0">
                                                      <block type="variables_set_local" id="blk_set50">
                                                        <field name="VAR" id="var_5">當月天數</field>
                                                        <value name="VALUE">
                                                          <block type="math_number" id="blk_num51">
                                                            <field name="NUM">29</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </statement>
                                                    <statement name="ELSE">
                                                      <block type="variables_set_local" id="blk_set52">
                                                        <field name="VAR" id="var_5">當月天數</field>
                                                        <value name="VALUE">
                                                          <block type="math_number" id="blk_num53">
                                                            <field name="NUM">28</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </statement>
                                                  </block>
                                                </statement>
                                                <value name="IF1">
                                                  <block type="logic_operation" id="blk_logic54">
                                                    <field name="OP">OR</field>
                                                    <value name="A">
                                                      <block type="logic_operation" id="blk_logic55">
                                                        <field name="OP">OR</field>
                                                        <value name="A">
                                                          <block type="logic_compare" id="blk_cmp56">
                                                            <field name="OP">EQ</field>
                                                            <value name="A">
                                                              <block type="variables_get" id="blk_get57">
                                                                <field name="VAR" id="var_2">月</field>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <block type="math_number" id="blk_num58">
                                                                <field name="NUM">4</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <block type="logic_compare" id="blk_cmp59">
                                                            <field name="OP">EQ</field>
                                                            <value name="A">
                                                              <block type="variables_get" id="blk_get60">
                                                                <field name="VAR" id="var_2">月</field>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <block type="math_number" id="blk_num61">
                                                                <field name="NUM">6</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <block type="logic_operation" id="blk_logic62">
                                                        <field name="OP">OR</field>
                                                        <value name="A">
                                                          <block type="logic_compare" id="blk_cmp63">
                                                            <field name="OP">EQ</field>
                                                            <value name="A">
                                                              <block type="variables_get" id="blk_get64">
                                                                <field name="VAR" id="var_2">月</field>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <block type="math_number" id="blk_num65">
                                                                <field name="NUM">9</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <block type="logic_compare" id="blk_cmp66">
                                                            <field name="OP">EQ</field>
                                                            <value name="A">
                                                              <block type="variables_get" id="blk_get67">
                                                                <field name="VAR" id="var_2">月</field>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <block type="math_number" id="blk_num68">
                                                                <field name="NUM">11</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <statement name="DO1">
                                                  <block type="variables_set_local" id="blk_set69">
                                                    <field name="VAR" id="var_5">當月天數</field>
                                                    <value name="VALUE">
                                                      <block type="math_number" id="blk_num70">
                                                        <field name="NUM">30</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </statement>
                                                <statement name="ELSE">
                                                  <block type="variables_set_local" id="blk_set71">
                                                    <field name="VAR" id="var_5">當月天數</field>
                                                    <value name="VALUE">
                                                      <block type="math_number" id="blk_num72">
                                                        <field name="NUM">31</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </statement>
                                                <next>
                                                  <block type="controls_if" id="blk_if73">
                                                    <value name="IF0">
                                                      <block type="logic_compare" id="blk_cmp74">
                                                        <field name="OP">GT</field>
                                                        <value name="A">
                                                          <block type="variables_get" id="blk_get75">
                                                            <field name="VAR" id="var_3">日</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <block type="variables_get" id="blk_get76">
                                                            <field name="VAR" id="var_5">當月天數</field>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <statement name="DO0">
                                                      <block type="variables_set_local" id="blk_set77">
                                                        <field name="VAR" id="var_3">日</field>
                                                        <value name="VALUE">
                                                          <block type="math_number" id="blk_num78">
                                                            <field name="NUM">1</field>
                                                          </block>
                                                        </value>
                                                        <next>
                                                          <block type="math_change" id="blk_chg79">
                                                            <field name="VAR" id="var_2">月</field>
                                                            <value name="DELTA">
                                                              <shadow type="math_number" id="shd80">
                                                                <field name="NUM">1</field>
                                                              </shadow>
                                                            </value>
                                                            <next>
                                                              <block type="controls_if" id="blk_if81">
                                                                <value name="IF0">
                                                                  <block type="logic_compare" id="blk_cmp82">
                                                                    <field name="OP">GT</field>
                                                                    <value name="A">
                                                                      <block type="variables_get" id="blk_get83">
                                                                        <field name="VAR" id="var_2">月</field>
                                                                      </block>
                                                                    </value>
                                                                    <value name="B">
                                                                      <block type="math_number" id="blk_num84">
                                                                        <field name="NUM">12</field>
                                                                      </block>
                                                                    </value>
                                                                  </block>
                                                                </value>
                                                                <statement name="DO0">
                                                                  <block type="variables_set_local" id="blk_set85">
                                                                    <field name="VAR" id="var_2">月</field>
                                                                    <value name="VALUE">
                                                                      <block type="math_number" id="blk_num86">
                                                                        <field name="NUM">1</field>
                                                                      </block>
                                                                    </value>
                                                                    <next>
                                                                      <block type="math_change" id="blk_chg87">
                                                                        <field name="VAR" id="var_1">年</field>
                                                                        <value name="DELTA">
                                                                          <shadow type="math_number" id="shd88">
                                                                            <field name="NUM">1</field>
                                                                          </shadow>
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
                                      <block type="javascript_data_output" id="blk_output89">
                                        <value name="TEXT">
                                          <shadow type="text" id="shd90">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="variables_get" id="blk_get91">
                                            <field name="VAR" id="var_1">年</field>
                                          </block>
                                        </value>
                                        <next>
                                          <block type="javascript_data_output" id="blk_output92">
                                            <value name="TEXT">
                                              <shadow type="text" id="shd93">
                                                <field name="TEXT"></field>
                                              </shadow>
                                              <block type="variables_get" id="blk_get94">
                                                <field name="VAR" id="var_2">月</field>
                                              </block>
                                            </value>
                                            <next>
                                              <block type="javascript_data_output" id="blk_output95">
                                                <value name="TEXT">
                                                  <shadow type="text" id="shd96">
                                                    <field name="TEXT"></field>
                                                  </shadow>
                                                  <block type="variables_get" id="blk_get97">
                                                    <field name="VAR" id="var_3">日</field>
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
