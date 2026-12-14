window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">年</variable>
    <variable type="other" id="var_2">月</variable>
    <variable type="other" id="var_3">日</variable>
    <variable type="other" id="var_4">天數</variable>
    <variable type="other" id="var_5">當月天數</variable>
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
            <field name="VAR" id="var_1" variabletype="other">年</field>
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
                    <field name="VAR" id="var_2" variabletype="other">月</field>
                    <value name="VALUE">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT">0</field>
                      </shadow>
                      <block type="javascript_data_input_get_scratch" id="blk_answer8"></block>
                    </value>
                    <next>
                      <block type="javascript_data_input_scratch" id="blk_input11">
                        <value name="TEXT">
                          <shadow type="text_noquotes" id="shd12">
                            <field name="TEXT"></field>
                          </shadow>
                        </value>
                        <next>
                          <block type="variables_set_other" id="blk_set14">
                            <field name="VAR" id="var_3" variabletype="other">日</field>
                            <value name="VALUE">
                              <shadow type="text_noquotes" id="shd15">
                                <field name="TEXT">0</field>
                              </shadow>
                              <block type="javascript_data_input_get_scratch" id="blk_answer13"></block>
                            </value>
                            <next>
                              <block type="javascript_data_input_scratch" id="blk_input16">
                                <value name="TEXT">
                                  <shadow type="text_noquotes" id="shd17">
                                    <field name="TEXT"></field>
                                  </shadow>
                                </value>
                                <next>
                                  <block type="variables_set_other" id="blk_set19">
                                    <field name="VAR" id="var_4" variabletype="other">天數</field>
                                    <value name="VALUE">
                                      <shadow type="text_noquotes" id="shd20">
                                        <field name="TEXT">0</field>
                                      </shadow>
                                      <block type="javascript_data_input_get_scratch" id="blk_answer18"></block>
                                    </value>
                                    <next>
                                      <block type="controls_whileUntil_scratch" id="blk_while21">
                                        <field name="MODE">WHILE</field>
                                        <value name="BOOL">
                                          <block type="logic_compare" id="blk_cmp22">
                                            <field name="OP">GT</field>
                                            <value name="A">
                                              <shadow type="text_noquotes" id="shd23">
                                                <field name="TEXT">0</field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get24">
                                                <field name="VAR" id="var_4" variabletype="other">天數</field>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <shadow type="text_noquotes" id="shd25">
                                                <field name="TEXT">0</field>
                                              </shadow>
                                            </value>
                                          </block>
                                        </value>
                                        <statement name="DO">
                                          <block type="math_change_other" id="blk_chg26">
                                            <field name="VAR" id="var_4" variabletype="other">天數</field>
                                            <value name="DELTA">
                                              <shadow type="math_number" id="shd27">
                                                <field name="NUM">-1</field>
                                              </shadow>
                                            </value>
                                            <next>
                                              <block type="math_change_other" id="blk_chg28">
                                                <field name="VAR" id="var_3" variabletype="other">日</field>
                                                <value name="DELTA">
                                                  <shadow type="math_number" id="shd29">
                                                    <field name="NUM">1</field>
                                                  </shadow>
                                                </value>
                                                <next>
                                                  <block type="controls_if_2_scratch" id="blk_if30">
                                                    <value name="condition">
                                                      <block type="logic_compare" id="blk_cmp31">
                                                        <field name="OP">EQ</field>
                                                        <value name="A">
                                                          <shadow type="text_noquotes" id="shd32">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get33">
                                                            <field name="VAR" id="var_2" variabletype="other">月</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <shadow type="text_noquotes" id="shd34">
                                                            <field name="TEXT">2</field>
                                                          </shadow>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <statement name="statement_if">
                                                      <block type="controls_if_2_scratch" id="blk_if35">
                                                        <value name="condition">
                                                          <block type="logic_operation" id="blk_logic36">
                                                            <field name="OP">OR</field>
                                                            <value name="A">
                                                              <block type="logic_operation" id="blk_logic37">
                                                                <field name="OP">AND</field>
                                                                <value name="A">
                                                                  <block type="logic_compare" id="blk_cmp38">
                                                                    <field name="OP">EQ</field>
                                                                    <value name="A">
                                                                      <shadow type="text_noquotes" id="shd39">
                                                                        <field name="TEXT">0</field>
                                                                      </shadow>
                                                                      <block type="math_modulo" id="blk_mod40">
                                                                        <value name="DIVIDEND">
                                                                          <shadow type="math_number" id="shd41">
                                                                            <field name="NUM">0</field>
                                                                          </shadow>
                                                                          <block type="variables_get_other" id="blk_get42">
                                                                            <field name="VAR" id="var_1" variabletype="other">年</field>
                                                                          </block>
                                                                        </value>
                                                                        <value name="DIVISOR">
                                                                          <shadow type="math_number" id="shd43">
                                                                            <field name="NUM">4</field>
                                                                          </shadow>
                                                                        </value>
                                                                      </block>
                                                                    </value>
                                                                    <value name="B">
                                                                      <shadow type="text_noquotes" id="shd44">
                                                                        <field name="TEXT">0</field>
                                                                      </shadow>
                                                                    </value>
                                                                  </block>
                                                                </value>
                                                                <value name="B">
                                                                  <block type="logic_compare" id="blk_cmp45">
                                                                    <field name="OP">NEQ</field>
                                                                    <value name="A">
                                                                      <shadow type="text_noquotes" id="shd46">
                                                                        <field name="TEXT">0</field>
                                                                      </shadow>
                                                                      <block type="math_modulo" id="blk_mod47">
                                                                        <value name="DIVIDEND">
                                                                          <shadow type="math_number" id="shd48">
                                                                            <field name="NUM">0</field>
                                                                          </shadow>
                                                                          <block type="variables_get_other" id="blk_get49">
                                                                            <field name="VAR" id="var_1" variabletype="other">年</field>
                                                                          </block>
                                                                        </value>
                                                                        <value name="DIVISOR">
                                                                          <shadow type="math_number" id="shd50">
                                                                            <field name="NUM">100</field>
                                                                          </shadow>
                                                                        </value>
                                                                      </block>
                                                                    </value>
                                                                    <value name="B">
                                                                      <shadow type="text_noquotes" id="shd51">
                                                                        <field name="TEXT">0</field>
                                                                      </shadow>
                                                                    </value>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <block type="logic_compare" id="blk_cmp52">
                                                                <field name="OP">EQ</field>
                                                                <value name="A">
                                                                  <shadow type="text_noquotes" id="shd53">
                                                                    <field name="TEXT">0</field>
                                                                  </shadow>
                                                                  <block type="math_modulo" id="blk_mod54">
                                                                    <value name="DIVIDEND">
                                                                      <shadow type="math_number" id="shd55">
                                                                        <field name="NUM">0</field>
                                                                      </shadow>
                                                                      <block type="variables_get_other" id="blk_get56">
                                                                        <field name="VAR" id="var_1" variabletype="other">年</field>
                                                                      </block>
                                                                    </value>
                                                                    <value name="DIVISOR">
                                                                      <shadow type="math_number" id="shd57">
                                                                        <field name="NUM">400</field>
                                                                      </shadow>
                                                                    </value>
                                                                  </block>
                                                                </value>
                                                                <value name="B">
                                                                  <shadow type="text_noquotes" id="shd58">
                                                                    <field name="TEXT">0</field>
                                                                  </shadow>
                                                                </value>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <statement name="statement_if">
                                                          <block type="variables_set_other" id="blk_set59">
                                                            <field name="VAR" id="var_5" variabletype="other">當月天數</field>
                                                            <value name="VALUE">
                                                              <shadow type="text_noquotes" id="shd60">
                                                                <field name="TEXT">29</field>
                                                              </shadow>
                                                            </value>
                                                          </block>
                                                        </statement>
                                                        <statement name="statement_else">
                                                          <block type="variables_set_other" id="blk_set61">
                                                            <field name="VAR" id="var_5" variabletype="other">當月天數</field>
                                                            <value name="VALUE">
                                                              <shadow type="text_noquotes" id="shd62">
                                                                <field name="TEXT">28</field>
                                                              </shadow>
                                                            </value>
                                                          </block>
                                                        </statement>
                                                      </block>
                                                    </statement>
                                                    <statement name="statement_else">
                                                      <block type="controls_if_2_scratch" id="blk_if63">
                                                        <value name="condition">
                                                          <block type="logic_operation" id="blk_logic64">
                                                            <field name="OP">OR</field>
                                                            <value name="A">
                                                              <block type="logic_operation" id="blk_logic65">
                                                                <field name="OP">OR</field>
                                                                <value name="A">
                                                                  <block type="logic_compare" id="blk_cmp66">
                                                                    <field name="OP">EQ</field>
                                                                    <value name="A">
                                                                      <shadow type="text_noquotes" id="shd67">
                                                                        <field name="TEXT">0</field>
                                                                      </shadow>
                                                                      <block type="variables_get_other" id="blk_get68">
                                                                        <field name="VAR" id="var_2" variabletype="other">月</field>
                                                                      </block>
                                                                    </value>
                                                                    <value name="B">
                                                                      <shadow type="text_noquotes" id="shd69">
                                                                        <field name="TEXT">4</field>
                                                                      </shadow>
                                                                    </value>
                                                                  </block>
                                                                </value>
                                                                <value name="B">
                                                                  <block type="logic_compare" id="blk_cmp70">
                                                                    <field name="OP">EQ</field>
                                                                    <value name="A">
                                                                      <shadow type="text_noquotes" id="shd71">
                                                                        <field name="TEXT">0</field>
                                                                      </shadow>
                                                                      <block type="variables_get_other" id="blk_get72">
                                                                        <field name="VAR" id="var_2" variabletype="other">月</field>
                                                                      </block>
                                                                    </value>
                                                                    <value name="B">
                                                                      <shadow type="text_noquotes" id="shd73">
                                                                        <field name="TEXT">6</field>
                                                                      </shadow>
                                                                    </value>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <block type="logic_operation" id="blk_logic74">
                                                                <field name="OP">OR</field>
                                                                <value name="A">
                                                                  <block type="logic_compare" id="blk_cmp75">
                                                                    <field name="OP">EQ</field>
                                                                    <value name="A">
                                                                      <shadow type="text_noquotes" id="shd76">
                                                                        <field name="TEXT">0</field>
                                                                      </shadow>
                                                                      <block type="variables_get_other" id="blk_get77">
                                                                        <field name="VAR" id="var_2" variabletype="other">月</field>
                                                                      </block>
                                                                    </value>
                                                                    <value name="B">
                                                                      <shadow type="text_noquotes" id="shd78">
                                                                        <field name="TEXT">9</field>
                                                                      </shadow>
                                                                    </value>
                                                                  </block>
                                                                </value>
                                                                <value name="B">
                                                                  <block type="logic_compare" id="blk_cmp79">
                                                                    <field name="OP">EQ</field>
                                                                    <value name="A">
                                                                      <shadow type="text_noquotes" id="shd80">
                                                                        <field name="TEXT">0</field>
                                                                      </shadow>
                                                                      <block type="variables_get_other" id="blk_get81">
                                                                        <field name="VAR" id="var_2" variabletype="other">月</field>
                                                                      </block>
                                                                    </value>
                                                                    <value name="B">
                                                                      <shadow type="text_noquotes" id="shd82">
                                                                        <field name="TEXT">11</field>
                                                                      </shadow>
                                                                    </value>
                                                                  </block>
                                                                </value>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <statement name="statement_if">
                                                          <block type="variables_set_other" id="blk_set83">
                                                            <field name="VAR" id="var_5" variabletype="other">當月天數</field>
                                                            <value name="VALUE">
                                                              <shadow type="text_noquotes" id="shd84">
                                                                <field name="TEXT">30</field>
                                                              </shadow>
                                                            </value>
                                                          </block>
                                                        </statement>
                                                        <statement name="statement_else">
                                                          <block type="variables_set_other" id="blk_set85">
                                                            <field name="VAR" id="var_5" variabletype="other">當月天數</field>
                                                            <value name="VALUE">
                                                              <shadow type="text_noquotes" id="shd86">
                                                                <field name="TEXT">31</field>
                                                              </shadow>
                                                            </value>
                                                          </block>
                                                        </statement>
                                                      </block>
                                                    </statement>
                                                    <next>
                                                      <block type="controls_if_1_scratch" id="blk_if87">
                                                        <value name="condition">
                                                          <block type="logic_compare" id="blk_cmp88">
                                                            <field name="OP">GT</field>
                                                            <value name="A">
                                                              <shadow type="text_noquotes" id="shd89">
                                                                <field name="TEXT">0</field>
                                                              </shadow>
                                                              <block type="variables_get_other" id="blk_get90">
                                                                <field name="VAR" id="var_3" variabletype="other">日</field>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <shadow type="text_noquotes" id="shd91">
                                                                <field name="TEXT">0</field>
                                                              </shadow>
                                                              <block type="variables_get_other" id="blk_get92">
                                                                <field name="VAR" id="var_5" variabletype="other">當月天數</field>
                                                              </block>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <statement name="statement_if">
                                                          <block type="variables_set_other" id="blk_set93">
                                                            <field name="VAR" id="var_3" variabletype="other">日</field>
                                                            <value name="VALUE">
                                                              <shadow type="text_noquotes" id="shd94">
                                                                <field name="TEXT">1</field>
                                                              </shadow>
                                                            </value>
                                                            <next>
                                                              <block type="math_change_other" id="blk_chg95">
                                                                <field name="VAR" id="var_2" variabletype="other">月</field>
                                                                <value name="DELTA">
                                                                  <shadow type="math_number" id="shd96">
                                                                    <field name="NUM">1</field>
                                                                  </shadow>
                                                                </value>
                                                                <next>
                                                                  <block type="controls_if_1_scratch" id="blk_if97">
                                                                    <value name="condition">
                                                                      <block type="logic_compare" id="blk_cmp98">
                                                                        <field name="OP">GT</field>
                                                                        <value name="A">
                                                                          <shadow type="text_noquotes" id="shd99">
                                                                            <field name="TEXT">0</field>
                                                                          </shadow>
                                                                          <block type="variables_get_other" id="blk_get100">
                                                                            <field name="VAR" id="var_2" variabletype="other">月</field>
                                                                          </block>
                                                                        </value>
                                                                        <value name="B">
                                                                          <shadow type="text_noquotes" id="shd101">
                                                                            <field name="TEXT">12</field>
                                                                          </shadow>
                                                                        </value>
                                                                      </block>
                                                                    </value>
                                                                    <statement name="statement_if">
                                                                      <block type="variables_set_other" id="blk_set102">
                                                                        <field name="VAR" id="var_2" variabletype="other">月</field>
                                                                        <value name="VALUE">
                                                                          <shadow type="text_noquotes" id="shd103">
                                                                            <field name="TEXT">1</field>
                                                                          </shadow>
                                                                        </value>
                                                                        <next>
                                                                          <block type="math_change_other" id="blk_chg104">
                                                                            <field name="VAR" id="var_1" variabletype="other">年</field>
                                                                            <value name="DELTA">
                                                                              <shadow type="math_number" id="shd105">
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
                                          <block type="javascript_data_output_scratch" id="blk_output106">
                                            <value name="TEXT">
                                              <shadow type="text_noquotes" id="shd107">
                                                <field name="TEXT"></field>
                                              </shadow>
                                              <block type="variables_get_other" id="blk_get108">
                                                <field name="VAR" id="var_1" variabletype="other">年</field>
                                              </block>
                                            </value>
                                            <next>
                                              <block type="javascript_data_output_scratch" id="blk_output109">
                                                <value name="TEXT">
                                                  <shadow type="text_noquotes" id="shd110">
                                                    <field name="TEXT"></field>
                                                  </shadow>
                                                  <block type="variables_get_other" id="blk_get111">
                                                    <field name="VAR" id="var_2" variabletype="other">月</field>
                                                  </block>
                                                </value>
                                                <next>
                                                  <block type="javascript_data_output_scratch" id="blk_output112">
                                                    <value name="TEXT">
                                                      <shadow type="text_noquotes" id="shd113">
                                                        <field name="TEXT"></field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get114">
                                                        <field name="VAR" id="var_3" variabletype="other">日</field>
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
    </next>
  </block>
</xml>
`;
